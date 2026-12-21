import { Request, Response } from "express";
import Service from "../models/Service";
import { serviceSchema } from "../schemas/serviceSchema";

export const createService = async (req: Request, res: Response) => {
  const validation = serviceSchema.safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      message: "Invalid service data",
      errors: validation.error.issues,
    });
  }

  try {
    const service = await Service.create(validation.data);

    return res.status(201).json({
      message: "Service created successfully",
      service,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
};

export const getServices = async (req: Request, res: Response) => {
  try {
    const services = await Service.find({ isActive: true });

    return res.status(200).json({
      services,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Server error",
    });
  }
};

export const getServiceById = async (req: Request, res: Response) => {
  try {
    const service = await Service.findOne({
      _id: req.params.id,
      isActive: true,
    });

    if (!service) {
      return res.status(404).json({
        message: "Service not found",
      });
    }

    return res.status(200).json({
      service,
    });
  } catch (error) {
    return res.status(400).json({
      message: "Invalid service ID",
    });
  }
};

export const updateService = async (req: Request, res: Response) => {
  const validation = serviceSchema.partial().safeParse(req.body);

  if (!validation.success) {
    return res.status(400).json({
      message: "Invalid service data",
      errors: validation.error.issues,
    });
  }

  try {
    const service = await Service.findByIdAndUpdate(
      req.params.id,
      validation.data,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!service) {
      return res.status(404).json({
        message: "Service not found",
      });
    }

    return res.status(200).json({
      message: "Service updated successfully",
      service,
    });
  } catch (error) {
    return res.status(400).json({
      message: "Invalid service ID or data",
    });
  }
};

export const deleteService = async (req: Request, res: Response) => {
  try {
    const service = await Service.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!service) {
      return res.status(404).json({
        message: "Service not found",
      });
    }

    return res.status(200).json({
      message: "Service deactivated successfully",
    });
  } catch (error) {
    return res.status(400).json({
      message: "Invalid service ID",
    });
  }
};