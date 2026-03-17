import api from "./api";

export const getDoctorQueue = async () => {
  const response = await api.get("/doctor/queue");
  return response.data;
};

export const addPrescription = async (appointmentId, data) => {
  const response = await api.post(`/prescriptions/${appointmentId}`, data);
  return response.data;
};
export const addReport = async (appointmentId, data) => {
  const response = await api.post(`/reports/${appointmentId}`, data);
  return response.data;
};
