$ErrorActionPreference = "Stop"

$SourceUri = ''
$DestinationUri = ''

$Database = "test"
$Timestamp = Get-Date -Format "yyyyMMdd-HHmmss"
$SourceBackup = Join-Path $PSScriptRoot "source-test-$Timestamp.archive.gz"
$DestinationBackup = Join-Path $PSScriptRoot "destination-test-before-copy-$Timestamp.archive.gz"

if ($SourceUri -eq $DestinationUri) {
  throw "Source and destination URIs are identical. Copy cancelled."
}

Write-Host "Backing up source test database..."
mongodump --uri="$SourceUri" --db="$Database" --archive="$SourceBackup" --gzip
if ($LASTEXITCODE -ne 0) {
  throw "Source backup failed. Destination was not changed."
}

Write-Host "Backing up destination test database..."
mongodump --uri="$DestinationUri" --db="$Database" --archive="$DestinationBackup" --gzip
if ($LASTEXITCODE -ne 0) {
  throw "Destination backup failed. Destination was not changed."
}

Write-Host "Replacing destination database '$Database'..."
mongosh "$DestinationUri" --quiet --eval 'db.getSiblingDB("test").dropDatabase()'
if ($LASTEXITCODE -ne 0) {
  throw "Could not replace destination test database. Check mongosh access."
}

Write-Host "Restoring source test database to destination..."
mongorestore `
  --uri="$DestinationUri" `
  --archive="$SourceBackup" `
  --gzip `
  --nsFrom="test.*" `
  --nsTo="test.*"

if ($LASTEXITCODE -ne 0) {
  throw "Restore failed. The backups are saved beside this script."
}

Write-Host "Done. Only the destination 'test' database was replaced."
Write-Host "Source backup:      $SourceBackup"
Write-Host "Destination backup: $DestinationBackup"