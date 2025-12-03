export class InventoryResult {
  constructor(
    id,
    assetId,
    userId,
    scanned,
    comment,
    status,
    scannedAt,
    createdAt,
    updatedAt
  ) {
    this.id = id;
    this.assetId = assetId;
    this.userId = userId;
    this.scanned = scanned;
    this.comment = comment;
    this.status = status;
    this.scannedAt = scannedAt;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}