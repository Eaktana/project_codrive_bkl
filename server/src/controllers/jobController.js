import prisma from "../config/prisma.js"; // ปรับ path ให้ตรงกับโครงสร้างใหม่

export const createShippingNote = async (req, res) => {
  const { snNumber, adminId, jobPrice, truckType, deliveryOrders } = req.body;
  try {
    const newSn = await prisma.shippingNote.create({
      data: {
        snNumber,
        adminId,
        jobPrice,
        truckType,
        deliveryOrders: {
          create: deliveryOrders.map((order) => ({
            doNumber: order.doNumber,
            customerId: order.customerId,
            warehouseId: order.warehouseId,
            brand: order.brand,
            models: {
              create: order.models.map((model) => ({
                modelName: model.modelName,
                cbm: model.cbm,
                quantity: model.quantity,
              })),
            },
          })),
        },
      },
      include: {
        deliveryOrders: true,
      },
    });
    return res.status(201).json({
      success: true,
      message: "บันทึกข้อมูลสำเร็จ",
      data: newSn,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "เกิดข้อผิดพลาดในการบันทึกข้อมูล",
      error: error.message,
    });
  }
};

export const boardShippingNotes = async (req, res) => {
  try {
    const jobs = await prisma.shippingNote.findMany({
      where: {
        currentStatus: "OPEN",
      },
      include: {
        deliveryOrders: {
          include: {
            customer: true,
            models: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return res.status(200).json({
      success: true,
      message: "ดึงข้อมูลสำเร็จ",
      data: jobs,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "เกิดข้อผิดพลาดในการดึงข้อมูล",
      error: error.message,
    });
  }
};

export const acceptShippingNote = async (req, res) => {
  const { id } = req.params;
  const userIdFromToken = req.user?.userId;

  try {
    const driverRecord = await prisma.driver.findUnique({
      where: { userId: Number(userIdFromToken) },
      select: { driverId: true },
    });

    if (!driverRecord) {
      return res.status(404).json({
        success: false,
        message: "ไม่พบข้อมูลพนักงานขับรถสำหรับผู้ใช้งานนี้",
      });
    }

    const job = await prisma.shippingNote.findUnique({
      where: { snId: Number(id) },
    });

    if (!job || job.currentStatus !== "OPEN") {
      return res.status(400).json({
        success: false,
        message: "งานนี้ถูกรับไปแล้วหรือสถานะไม่ถูกต้อง",
      });
    }

    const updatedJob = await prisma.shippingNote.update({
      where: {
        snId: Number(id),
      },
      data: {
        currentStatus: "ACCEPTED",
        driverId: driverRecord.driverId,
      },
    });

    return res.status(200).json({
      success: true,
      message: "คุณรับงานสำเร็จแล้ว",
      data: updatedJob,
    });
  } catch (error) {
    console.error("❌ Prisma Error:", error);
    return res.status(500).json({
      success: false,
      message: "เกิดข้อผิดพลาดภายในระบบ",
      error: error.message,
    });
  }
};

export const getMyJob = async (req, res) => {
  const { driverId } = req.params;

  try {
    const driverRecord = await prisma.driver.findUnique({
      where: { userId: Number(driverId) },
      select: { driverId: true }
    });

    if (!driverRecord) {
      return res.status(404).json({
        success: false,
        message: "ไม่พบข้อมูลคนขับ",
      });
    }

    const jobs = await prisma.shippingNote.findMany({
      where: {
        driverId: driverRecord.driverId,
        currentStatus: {
          in: ["ACCEPTED", "LOADING", "DELIVERING"] 
        }
      },
      include: {
        deliveryOrders: {
          include: {
            customer: true,
            models: true,
          },
        },
      },
      orderBy: { updatedAt: "desc" },
    });

    return res.status(200).json({
      success: true,
      data: jobs,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};