import bcrypt from "bcrypt";
import prisma from "../src/config/prisma.js";

async function main() {
  console.log("🚀 กำลังเชื่อมต่อฐานข้อมูล...");
  const hashedPassword = await bcrypt.hash("bkl12345", 10);

  await prisma.user.upsert({
    where: { username: "admin_bkl" },
    update: {
      admin: {
        upsert: {
          create: {
            fullName: "Admin BKL Main",
            phone: "0812345678",
          },
          update: {
            fullName: "Admin BKL Main",
            phone: "0812345678",
          },
        },
      },
    },
    create: {
      username: "admin_bkl",
      password: hashedPassword,
      role: "ADMIN",
      lineId: "BKL_ADMIN_01",
      // เพิ่มส่วนนี้เพื่อไปสร้างข้อมูลในตาราง Admin
      admin: {
        create: {
          fullName: "Admin BKL Main",
          phone: "0812345678",
        },
      },
    },
  });

  // 2. สร้าง USER + CHECKER
  await prisma.user.upsert({
    where: { username: "checker_01" },
    update: {
      checker: {
        upsert: {
          create: {
            fullName: "Checker Service 01",
            phone: "0899999999",
          },
          update: {
            fullName: "Checker Service 01",
            phone: "0899999999",
          },
        },
      },
    },
    create: {
      username: "checker_01",
      password: hashedPassword,
      role: "CHECKER",
      lineId: "BKL_CHECK_01",
      // เพิ่มส่วนนี้เพื่อไปสร้างข้อมูลในตาราง Checker
      checker: {
        create: {
          fullName: "Checker Service 01",
          phone: "0899999999",
        },
      },
    },
  });

  console.log(
    "Seeding สำเร็จ: สร้าง User พร้อมข้อมูล Admin และ Checker เรียบร้อยครับ!"
  );
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
