export class Asset {
  constructor(
    id,
    assetId,
    type,
    model,
    manufacturer,
    serialNumber,
    location,
    owner,
    status,
    qrCode,
    createdAt,
    updatedAt
 ) {
    this.id = id;
    this.assetId = assetId;
    this.type = type;
    this.model = model;
    this.manufacturer = manufacturer;
    this.serialNumber = serialNumber;
    this.location = location;
    this.owner = owner;
    this.status = status;
    this.qrCode = qrCode;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  // Метод для проверки прав доступа
  static hasAccess(userGroups) {
    return userGroups.some(group => 
      group.toLowerCase().includes('admin') || 
      group.toLowerCase().includes('superadmin')
    );
  }
}