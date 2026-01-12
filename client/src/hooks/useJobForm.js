// src/hooks/useJobForm.js
import { useState } from "react";
import api from "../api/axios.js"; // ระบุนามสกุล .js

export const useJobForm = () => {
  // ตัด <ShippingNote> ออกจาก useState
  const [formData, setFormData] = useState({
    snNumber: "",
    adminId: 1,
    jobPrice: 0,
    truckType: "",
    deliveryOrders: [
      {
        doNumber: "",
        brand: "",
        customerId: 1,
        warehouseId: 1,
        models: [{ modelName: "", cbm: 0, quantity: 1 }],
      },
    ],
  });

  // ตัด type ของ name และ value ออก
  const handleHeaderChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const addOrder = () => {
    setFormData((prev) => ({
      ...prev,
      deliveryOrders: [
        ...prev.deliveryOrders,
        {
          doNumber: "",
          brand: "",
          customerId: 1,
          warehouseId: 1,
          models: [{ modelName: "", cbm: 0, quantity: 1 }],
        },
      ],
    }));
  };

  const updateOrder = (index, name, value) => {
    setFormData((prev) => {
      const newOrders = [...prev.deliveryOrders];
      newOrders[index] = { ...newOrders[index], [name]: value };
      return { ...prev, deliveryOrders: newOrders };
    });
  };

  const addModel = (orderIndex) => {
    setFormData((prev) => {
      const newOrders = [...prev.deliveryOrders];
      const newModels = [
        ...newOrders[orderIndex].models,
        { modelName: "", cbm: 0, quantity: 1 },
      ];
      newOrders[orderIndex] = { ...newOrders[orderIndex], models: newModels };
      return { ...prev, deliveryOrders: newOrders };
    });
  };

  const updateModel = (orderIndex, modelIndex, name, value) => {
    setFormData((prev) => {
      const newOrders = [...prev.deliveryOrders];
      const newModels = [...newOrders[orderIndex].models];
      newModels[modelIndex] = { ...newModels[modelIndex], [name]: value };
      newOrders[orderIndex] = { ...newOrders[orderIndex], models: newModels };
      return { ...prev, deliveryOrders: newOrders };
    });
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    try {
      // ตรวจสอบความถูกต้องของข้อมูลก่อนส่ง (Optional)
      console.log("Sending Data:", formData);

      const response = await api.post("/jobs/createSn", formData);
      alert("บันทึกสำเร็จ!");
      return response.data;
    } catch (error) {
      console.error("Submit Error:", error.response?.data || error.message);
      alert(
        "เกิดข้อผิดพลาดในการบันทึกข้อมูล: " +
          (error.response?.data?.message || "Internal Server Error")
      );
    }
  };

  const removeOrder = (index) => {
    setFormData((prev) => ({
      ...prev,
      deliveryOrders: prev.deliveryOrders.filter((_, i) => i !== index),
    }));
  };

  const removeModel = (orderIndex, modelIndex) => {
    setFormData((prev) => {
      const newOrders = [...prev.deliveryOrders];
      newOrders[orderIndex].models = newOrders[orderIndex].models.filter(
        (_, i) => i !== modelIndex
      );
      return { ...prev, deliveryOrders: newOrders };
    });
  };

  return {
    formData,
    handleHeaderChange,
    addOrder,
    updateOrder,
    addModel,
    updateModel,
    handleSubmit,
    removeOrder,
    removeModel,
  };
};
