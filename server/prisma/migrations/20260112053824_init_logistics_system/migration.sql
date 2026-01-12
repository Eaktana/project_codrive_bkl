-- CreateTable
CREATE TABLE `User` (
    `userId` INTEGER NOT NULL AUTO_INCREMENT,
    `username` VARCHAR(191) NULL,
    `password` VARCHAR(255) NULL,
    `lineId` VARCHAR(191) NOT NULL,
    `role` ENUM('ADMIN', 'DRIVER', 'CHECKER') NOT NULL DEFAULT 'DRIVER',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `User_username_key`(`username`),
    UNIQUE INDEX `User_lineId_key`(`lineId`),
    PRIMARY KEY (`userId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Admin` (
    `adminId` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` INTEGER NOT NULL,
    `prefix` VARCHAR(20) NULL,
    `fullName` VARCHAR(255) NOT NULL,
    `phone` VARCHAR(20) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `Admin_userId_key`(`userId`),
    PRIMARY KEY (`adminId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Province` (
    `provinceId` INTEGER NOT NULL,
    `provinceName` VARCHAR(100) NOT NULL,

    PRIMARY KEY (`provinceId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `District` (
    `districtId` INTEGER NOT NULL,
    `provinceId` INTEGER NOT NULL,
    `districtName` VARCHAR(100) NOT NULL,

    PRIMARY KEY (`districtId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Subdistrict` (
    `subdistrictId` INTEGER NOT NULL,
    `districtId` INTEGER NOT NULL,
    `subdistrictName` VARCHAR(100) NOT NULL,
    `zipCode` VARCHAR(10) NOT NULL,

    PRIMARY KEY (`subdistrictId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Driver` (
    `driverId` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` INTEGER NOT NULL,
    `subdistrictId` INTEGER NULL,
    `status` ENUM('AVAILABLE', 'UNAVAILABLE') NOT NULL DEFAULT 'UNAVAILABLE',
    `prefix` VARCHAR(20) NULL,
    `fullName` VARCHAR(255) NOT NULL,
    `phone` VARCHAR(20) NOT NULL,
    `dob` DATE NULL,
    `addressDetail` TEXT NULL,
    `addressMoo` VARCHAR(20) NULL,
    `addressSoi` VARCHAR(100) NULL,
    `acceptTerms` BOOLEAN NOT NULL DEFAULT false,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `Driver_userId_key`(`userId`),
    PRIMARY KEY (`driverId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Helper` (
    `helperId` INTEGER NOT NULL AUTO_INCREMENT,
    `driverId` INTEGER NOT NULL,
    `prefix` VARCHAR(20) NULL,
    `fullName` VARCHAR(255) NOT NULL,
    `phone` VARCHAR(20) NULL,
    `imgIdCard` VARCHAR(255) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`helperId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `DriverDocument` (
    `driverDocId` INTEGER NOT NULL AUTO_INCREMENT,
    `driverId` INTEGER NOT NULL,
    `imgLicense` VARCHAR(255) NULL,
    `imgIdCard` VARCHAR(255) NULL,
    `imgFace` VARCHAR(255) NULL,
    `imgCarReg` VARCHAR(255) NULL,
    `imgCarFront` VARCHAR(255) NULL,
    `imgCarBack` VARCHAR(255) NULL,
    `imgCarLeft` VARCHAR(255) NULL,
    `imgCarRight` VARCHAR(255) NULL,
    `imgSafetyVest` VARCHAR(255) NULL,
    `imgSafetyShoes` VARCHAR(255) NULL,
    `imgSafetyChock` VARCHAR(255) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `DriverDocument_driverId_key`(`driverId`),
    PRIMARY KEY (`driverDocId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Contact` (
    `contactId` INTEGER NOT NULL AUTO_INCREMENT,
    `driverId` INTEGER NOT NULL,
    `contactPrefix` VARCHAR(20) NULL,
    `contactName` VARCHAR(255) NOT NULL,
    `contactPhone` VARCHAR(20) NOT NULL,
    `contactRelation` VARCHAR(100) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`contactId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ShippingNote` (
    `snId` INTEGER NOT NULL AUTO_INCREMENT,
    `snNumber` VARCHAR(50) NOT NULL,
    `adminId` INTEGER NULL,
    `driverId` INTEGER NULL,
    `currentStatus` ENUM('DRAFT', 'OPEN', 'CANCELLED', 'ACCEPTED', 'LOADING', 'DELIVERING', 'DELIVERED', 'PENDING_GR', 'PENDING_PAYMENT', 'COMPLETED') NOT NULL DEFAULT 'DRAFT',
    `jobPrice` DECIMAL(10, 2) NULL,
    `plannerName` VARCHAR(255) NULL,
    `truckType` VARCHAR(100) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `ShippingNote_snNumber_key`(`snNumber`),
    PRIMARY KEY (`snId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `DeliveryOrder` (
    `doId` INTEGER NOT NULL AUTO_INCREMENT,
    `snId` INTEGER NOT NULL,
    `customerId` INTEGER NULL,
    `warehouseId` INTEGER NULL,
    `doNumber` VARCHAR(50) NULL,
    `brand` VARCHAR(100) NULL,
    `deliveryReceiveDate` DATE NULL,
    `deliveryDueDate` DATE NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`doId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `ProductModel` (
    `modelId` INTEGER NOT NULL AUTO_INCREMENT,
    `doId` INTEGER NOT NULL,
    `modelName` VARCHAR(255) NULL,
    `cbm` DECIMAL(10, 2) NULL,
    `quantity` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`modelId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Customer` (
    `customerId` INTEGER NOT NULL AUTO_INCREMENT,
    `customerName` VARCHAR(255) NOT NULL,
    `customerPhone` VARCHAR(20) NULL,
    `customerAddress` TEXT NULL,
    `customerArea` VARCHAR(100) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`customerId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Warehouse` (
    `warehouseId` INTEGER NOT NULL AUTO_INCREMENT,
    `warehouseName` VARCHAR(255) NOT NULL,
    `warehousePhone` VARCHAR(20) NULL,
    `warehouseAddress` TEXT NULL,
    `latitude` DECIMAL(10, 8) NULL,
    `longitude` DECIMAL(11, 8) NULL,
    `operatingHours` VARCHAR(100) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`warehouseId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Checker` (
    `checkerId` INTEGER NOT NULL AUTO_INCREMENT,
    `userId` INTEGER NOT NULL,
    `prefix` VARCHAR(20) NULL,
    `fullName` VARCHAR(255) NOT NULL,
    `phone` VARCHAR(20) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `Checker_userId_key`(`userId`),
    PRIMARY KEY (`checkerId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `CheckerLog` (
    `checkerLogId` INTEGER NOT NULL AUTO_INCREMENT,
    `checkerId` INTEGER NOT NULL,
    `snId` INTEGER NOT NULL,
    `warehouseId` INTEGER NOT NULL,
    `inspectionResult` ENUM('PENDING', 'CORRECT', 'INCORRECT') NOT NULL DEFAULT 'PENDING',
    `visualTagSigned` BOOLEAN NOT NULL DEFAULT false,
    `checkTimestamp` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`checkerLogId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `DeliveryEvidence` (
    `evidenceId` INTEGER NOT NULL AUTO_INCREMENT,
    `doId` INTEGER NOT NULL,
    `statusReceive` ENUM('PENDING', 'RECEIVING', 'RECEIVED') NOT NULL DEFAULT 'PENDING',
    `statusShipping` ENUM('PENDING', 'SHIPPING', 'SHIPPED', 'REJECTED') NOT NULL DEFAULT 'PENDING',
    `receivePhotoShipUrl` VARCHAR(255) NULL,
    `receivePhotoSignUrl` VARCHAR(255) NULL,
    `receiveRemark` TEXT NULL,
    `receivedAt` DATETIME(3) NULL,
    `shippingPhotoShipUrl` VARCHAR(255) NULL,
    `shippingPhotoSignUrl` VARCHAR(255) NULL,
    `shippingRemark` TEXT NULL,
    `shippedAt` DATETIME(3) NULL,
    `customerSatisfaction` INTEGER NULL,
    `GR_Return_Method` VARCHAR(100) NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `DeliveryEvidence_doId_key`(`doId`),
    PRIMARY KEY (`evidenceId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Payment` (
    `paymentId` INTEGER NOT NULL AUTO_INCREMENT,
    `snId` INTEGER NOT NULL,
    `amount` DECIMAL(10, 2) NOT NULL,
    `slipImageUrl` VARCHAR(255) NULL,
    `processedBy` INTEGER NULL,
    `paidAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`paymentId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `TravelExpenses` (
    `travelExpenseId` INTEGER NOT NULL AUTO_INCREMENT,
    `snId` INTEGER NOT NULL,
    `expenseType` VARCHAR(100) NULL,
    `amount` DECIMAL(10, 2) NOT NULL,
    `receiptImageUrl` VARCHAR(255) NULL,
    `recordedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`travelExpenseId`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Admin` ADD CONSTRAINT `Admin_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`userId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `District` ADD CONSTRAINT `District_provinceId_fkey` FOREIGN KEY (`provinceId`) REFERENCES `Province`(`provinceId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Subdistrict` ADD CONSTRAINT `Subdistrict_districtId_fkey` FOREIGN KEY (`districtId`) REFERENCES `District`(`districtId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Driver` ADD CONSTRAINT `Driver_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`userId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Driver` ADD CONSTRAINT `Driver_subdistrictId_fkey` FOREIGN KEY (`subdistrictId`) REFERENCES `Subdistrict`(`subdistrictId`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Helper` ADD CONSTRAINT `Helper_driverId_fkey` FOREIGN KEY (`driverId`) REFERENCES `Driver`(`driverId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DriverDocument` ADD CONSTRAINT `DriverDocument_driverId_fkey` FOREIGN KEY (`driverId`) REFERENCES `Driver`(`driverId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Contact` ADD CONSTRAINT `Contact_driverId_fkey` FOREIGN KEY (`driverId`) REFERENCES `Driver`(`driverId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ShippingNote` ADD CONSTRAINT `ShippingNote_adminId_fkey` FOREIGN KEY (`adminId`) REFERENCES `Admin`(`adminId`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ShippingNote` ADD CONSTRAINT `ShippingNote_driverId_fkey` FOREIGN KEY (`driverId`) REFERENCES `Driver`(`driverId`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DeliveryOrder` ADD CONSTRAINT `DeliveryOrder_snId_fkey` FOREIGN KEY (`snId`) REFERENCES `ShippingNote`(`snId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DeliveryOrder` ADD CONSTRAINT `DeliveryOrder_customerId_fkey` FOREIGN KEY (`customerId`) REFERENCES `Customer`(`customerId`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DeliveryOrder` ADD CONSTRAINT `DeliveryOrder_warehouseId_fkey` FOREIGN KEY (`warehouseId`) REFERENCES `Warehouse`(`warehouseId`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `ProductModel` ADD CONSTRAINT `ProductModel_doId_fkey` FOREIGN KEY (`doId`) REFERENCES `DeliveryOrder`(`doId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Checker` ADD CONSTRAINT `Checker_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `User`(`userId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `CheckerLog` ADD CONSTRAINT `CheckerLog_checkerId_fkey` FOREIGN KEY (`checkerId`) REFERENCES `Checker`(`checkerId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `CheckerLog` ADD CONSTRAINT `CheckerLog_snId_fkey` FOREIGN KEY (`snId`) REFERENCES `ShippingNote`(`snId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `CheckerLog` ADD CONSTRAINT `CheckerLog_warehouseId_fkey` FOREIGN KEY (`warehouseId`) REFERENCES `Warehouse`(`warehouseId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `DeliveryEvidence` ADD CONSTRAINT `DeliveryEvidence_doId_fkey` FOREIGN KEY (`doId`) REFERENCES `DeliveryOrder`(`doId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Payment` ADD CONSTRAINT `Payment_snId_fkey` FOREIGN KEY (`snId`) REFERENCES `ShippingNote`(`snId`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `TravelExpenses` ADD CONSTRAINT `TravelExpenses_snId_fkey` FOREIGN KEY (`snId`) REFERENCES `ShippingNote`(`snId`) ON DELETE RESTRICT ON UPDATE CASCADE;
