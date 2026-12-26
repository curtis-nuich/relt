param location string = resourceGroup().location
param draftLocation string = 'eastasia'
param allowedIp string
param cmsPublic bool = false
param ssoClientId string = '73ee7f47-cc22-42ef-8bc7-8e46df92b12e'

var suffix = uniqueString(resourceGroup().id)
var cmsName = 'cms-relt-${suffix}'
var cmsUrl = 'https://${cmsName}.azurewebsites.net'
var dbName = 'strapi'
var dbUser = 'strapi'
var uploadsContainer = 'uploads'
var appSubnetPrefix = '10.0.1.0/26'
var dbSubnetPrefix = '10.0.2.0/28'

var allowedIpRule = [
  {
    name: 'admin'
    action: 'Allow'
    priority: 100
    ipAddress: '${allowedIp}/32'
  }
]

resource vault 'Microsoft.KeyVault/vaults@2026-02-01' existing = {
  name: 'kv-relt-${suffix}'
}

resource dbNsg 'Microsoft.Network/networkSecurityGroups@2026-05-01' = {
  name: 'nsg-relt-db'
  location: location
  properties: {
    securityRules: [
      {
        name: 'AllowPostgresFromApp'
        properties: {
          priority: 100
          direction: 'Inbound'
          access: 'Allow'
          protocol: 'Tcp'
          sourceAddressPrefixes: [appSubnetPrefix, dbSubnetPrefix]
          sourcePortRange: '*'
          destinationAddressPrefix: dbSubnetPrefix
          destinationPortRange: '5432'
        }
      }
      {
        name: 'DenyVnetInbound'
        properties: {
          priority: 4096
          direction: 'Inbound'
          access: 'Deny'
          protocol: '*'
          sourceAddressPrefix: 'VirtualNetwork'
          sourcePortRange: '*'
          destinationAddressPrefix: '*'
          destinationPortRange: '*'
        }
      }
    ]
  }
}

resource vnet 'Microsoft.Network/virtualNetworks@2026-05-01' = {
  name: 'vnet-relt'
  location: location
  properties: {
    addressSpace: {
      addressPrefixes: ['10.0.0.0/16']
    }
    subnets: [
      {
        name: 'app'
        properties: {
          addressPrefix: appSubnetPrefix
          delegations: [
            {
              name: 'app-service'
              properties: {
                serviceName: 'Microsoft.Web/serverFarms'
              }
            }
          ]
        }
      }
      {
        name: 'db'
        properties: {
          addressPrefix: dbSubnetPrefix
          networkSecurityGroup: {
            id: dbNsg.id
          }
          serviceEndpoints: [
            {
              service: 'Microsoft.Storage'
            }
          ]
          delegations: [
            {
              name: 'postgres'
              properties: {
                serviceName: 'Microsoft.DBforPostgreSQL/flexibleServers'
              }
            }
          ]
        }
      }
    ]
  }

  resource appSubnet 'subnets' existing = {
    name: 'app'
  }

  resource dbSubnet 'subnets' existing = {
    name: 'db'
  }
}

resource dbDnsZone 'Microsoft.Network/privateDnsZones@2024-06-01' = {
  name: 'relt.private.postgres.database.azure.com'
  location: 'global'

  resource link 'virtualNetworkLinks' = {
    name: 'vnet-relt'
    location: 'global'
    properties: {
      registrationEnabled: false
      virtualNetwork: {
        id: vnet.id
      }
    }
  }
}

module postgres 'postgres.bicep' = {
  name: 'postgres'
  params: {
    location: location
    name: 'psql-relt-${suffix}'
    subnetId: vnet::dbSubnet.id
    privateDnsZoneId: dbDnsZone.id
    adminLogin: dbUser
    adminPassword: vault.getSecret('db-password')
    databaseName: dbName
  }
  dependsOn: [dbDnsZone::link]
}

resource storage 'Microsoft.Storage/storageAccounts@2025-06-01' = {
  name: 'strelt${suffix}'
  location: location
  kind: 'StorageV2'
  sku: {
    name: 'Standard_LRS'
  }
  properties: {
    accessTier: 'Hot'
    supportsHttpsTrafficOnly: true
    minimumTlsVersion: 'TLS1_2'
    allowBlobPublicAccess: true
    allowCrossTenantReplication: false
    defaultToOAuthAuthentication: true
  }

  resource blob 'blobServices' = {
    name: 'default'
    properties: {
      deleteRetentionPolicy: {
        enabled: true
        days: 7
      }
      containerDeleteRetentionPolicy: {
        enabled: true
        days: 7
      }
      cors: {
        corsRules: [
          {
            allowedOrigins: [cmsUrl]
            allowedMethods: ['GET', 'HEAD']
            allowedHeaders: ['*']
            exposedHeaders: ['*']
            maxAgeInSeconds: 3600
          }
        ]
      }
    }

    resource uploads 'containers' = {
      name: uploadsContainer
      properties: {
        publicAccess: 'Blob'
      }
    }
  }
}

resource storageKey 'Microsoft.KeyVault/vaults/secrets@2026-02-01' = {
  parent: vault
  name: 'storage-key'
  properties: {
    value: storage.listKeys().keys[0].value
  }
}

resource plan 'Microsoft.Web/serverfarms@2025-03-01' = {
  name: 'plan-relt'
  location: location
  kind: 'linux'
  sku: {
    name: 'B1'
    tier: 'Basic'
  }
  properties: {
    reserved: true
  }
}

resource cms 'Microsoft.Web/sites@2025-03-01' = {
  name: cmsName
  location: location
  kind: 'app,linux'
  identity: {
    type: 'SystemAssigned'
  }
  properties: {
    serverFarmId: plan.id
    httpsOnly: true
    clientAffinityEnabled: false
    virtualNetworkSubnetId: vnet::appSubnet.id
    siteConfig: {
      linuxFxVersion: 'NODE|24-lts'
      appCommandLine: 'node node_modules/@strapi/strapi/bin/strapi.js start'
      alwaysOn: true
      http20Enabled: true
      minTlsVersion: '1.3'
      scmMinTlsVersion: '1.3'
      ftpsState: 'Disabled'
      remoteDebuggingEnabled: false
      healthCheckPath: '/_health'
      ipSecurityRestrictions: cmsPublic ? [] : allowedIpRule
      ipSecurityRestrictionsDefaultAction: cmsPublic ? 'Allow' : 'Deny'
      scmIpSecurityRestrictions: allowedIpRule
      scmIpSecurityRestrictionsDefaultAction: 'Deny'
      scmIpSecurityRestrictionsUseMain: false
    }
  }

  resource ftpLogin 'basicPublishingCredentialsPolicies' = {
    name: 'ftp'
    properties: {
      allow: false
    }
  }

  resource scmLogin 'basicPublishingCredentialsPolicies' = {
    name: 'scm'
    properties: {
      allow: false
    }
  }

  resource logs 'config' = {
    name: 'logs'
    properties: {
      applicationLogs: {
        fileSystem: {
          level: 'Information'
        }
      }
      httpLogs: {
        fileSystem: {
          enabled: true
          retentionInDays: 7
          retentionInMb: 35
        }
      }
    }
  }

  resource settings 'config' = {
    name: 'appsettings'
    properties: {
      NODE_ENV: 'production'
      HOST: '0.0.0.0'
      PUBLIC_URL: cmsUrl
      SCM_DO_BUILD_DURING_DEPLOYMENT: 'false'
      WEBSITE_RUN_FROM_PACKAGE: '1'
      WEBSITES_CONTAINER_START_TIME_LIMIT: '600'
      APP_KEYS: '@Microsoft.KeyVault(VaultName=${vault.name};SecretName=app-keys)'
      API_TOKEN_SALT: '@Microsoft.KeyVault(VaultName=${vault.name};SecretName=api-token-salt)'
      ADMIN_JWT_SECRET: '@Microsoft.KeyVault(VaultName=${vault.name};SecretName=admin-jwt-secret)'
      TRANSFER_TOKEN_SALT: '@Microsoft.KeyVault(VaultName=${vault.name};SecretName=transfer-token-salt)'
      JWT_SECRET: '@Microsoft.KeyVault(VaultName=${vault.name};SecretName=jwt-secret)'
      ENCRYPTION_KEY: '@Microsoft.KeyVault(VaultName=${vault.name};SecretName=encryption-key)'
      DATABASE_CLIENT: 'postgres'
      DATABASE_HOST: postgres.outputs.host
      DATABASE_PORT: '5432'
      DATABASE_NAME: dbName
      DATABASE_USERNAME: dbUser
      DATABASE_PASSWORD: '@Microsoft.KeyVault(VaultName=${vault.name};SecretName=db-password)'
      DATABASE_SSL: 'true'
      STORAGE_ACCOUNT: storage.name
      STORAGE_ACCOUNT_KEY: '@Microsoft.KeyVault(VaultName=${vault.name};SecretName=${storageKey.name})'
      STORAGE_CONTAINER_NAME: uploadsContainer
      STORAGE_URL: storage.properties.primaryEndpoints.blob
      AZUREAD_SSO_ENABLE: 'true'
      AZUREAD_TENANT_ID: tenant().tenantId
      AZUREAD_OAUTH_CLIENT_ID: ssoClientId
      AZUREAD_OAUTH_CLIENT_SECRET: '@Microsoft.KeyVault(VaultName=${vault.name};SecretName=sso-client-secret)'
    }
    dependsOn: [cmsVaultAccess]
  }
}

resource cmsVaultAccess 'Microsoft.KeyVault/vaults/accessPolicies@2026-02-01' = {
  parent: vault
  name: 'add'
  properties: {
    accessPolicies: [
      {
        tenantId: tenant().tenantId
        objectId: cms.identity.principalId
        permissions: {
          secrets: ['get']
        }
      }
    ]
  }
}

resource draftSite 'Microsoft.Web/staticSites@2025-03-01' = {
  name: 'draft-relt'
  location: draftLocation
  sku: {
    name: 'Free'
    tier: 'Free'
  }
  properties: {
    stagingEnvironmentPolicy: 'Disabled'
  }
}

output cmsUrl string = cmsUrl
output draftUrl string = 'https://${draftSite.properties.defaultHostname}'
