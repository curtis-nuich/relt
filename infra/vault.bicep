param location string = resourceGroup().location
param adminObjectId string

resource vault 'Microsoft.KeyVault/vaults@2026-02-01' = {
  name: 'kv-relt-${uniqueString(resourceGroup().id)}'
  location: location
  properties: {
    tenantId: tenant().tenantId
    sku: {
      family: 'A'
      name: 'standard'
    }
    enableRbacAuthorization: false
    enabledForTemplateDeployment: true
    enableSoftDelete: true
    softDeleteRetentionInDays: 7
    enablePurgeProtection: true
    accessPolicies: [
      {
        tenantId: tenant().tenantId
        objectId: adminObjectId
        permissions: {
          secrets: ['get', 'list', 'set']
        }
      }
    ]
  }
}

output vaultName string = vault.name
