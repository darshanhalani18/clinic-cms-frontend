import { useEffect, useState } from "react";
import {
  getDoctorQueue,
  addPrescription,
  addReport,
} from "../../services/doctorService";

function DoctorQueue() {
  const [queue, setQueue] = useState([]);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);

  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const [validationStates, setValidationStates] = useState({});
  const [openForms, setOpenForms] = useState({});

  const toggleForm = (id, type) => {
    const key = `${id}_${type}`;
    setOpenForms((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  useEffect(() => {
    fetchQueue();
  }, []);

  const fetchQueue = async () => {
    try {
      setLoading(true);
      const data = await getDoctorQueue();
      setQueue(data);
    } catch (err) {
      setErrorMsg("Failed to load queue.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (id, field, value) => {
    setFormData({
      ...formData,
      [id]: {
        ...formData[id],
        [field]: value,
      },
    });
  };

  const handleMedicineChange = (id, index, field, value) => {
    const currentData = formData[id] || {};
    const medicines = currentData.medicines || [
      { name: "", dosage: "", duration: "" },
    ];
    const newMedicines = [...medicines];
    newMedicines[index] = { ...newMedicines[index], [field]: value };
    setFormData({
      ...formData,
      [id]: {
        ...currentData,
        medicines: newMedicines,
      },
    });
  };

  const addMedicineField = (id) => {
    const currentData = formData[id] || {};
    const medicines = currentData.medicines || [
      { name: "", dosage: "", duration: "" },
    ];
    setFormData({
      ...formData,
      [id]: {
        ...currentData,
        medicines: [...medicines, { name: "", dosage: "", duration: "" }],
      },
    });
  };

  const removeMedicineField = (id, index) => {
    const currentData = formData[id] || {};
    const medicines = currentData.medicines || [
      { name: "", dosage: "", duration: "" },
    ];
    if (medicines.length > 1) {
      setFormData({
        ...formData,
        [id]: {
          ...currentData,
          medicines: medicines.filter((_, i) => i !== index),
        },
      });
    }
  };

  const handlePrescriptionSubmit = async (e, appointmentId) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formKey = `${appointmentId}_prescription`;

    setValidationStates({ ...validationStates, [formKey]: true });

    if (form.checkValidity() === false) {
      e.stopPropagation();
      return;
    }

    const data = formData[appointmentId] || {};
    const medicines = data.medicines || [
      { name: "", dosage: "", duration: "" },
    ];

    try {
      setErrorMsg("");
      await addPrescription(appointmentId, {
        medicines,
        notes: data.notes,
      });

      setSuccessMsg("Prescription added successfully.");
      setFormData({
        ...formData,
        [appointmentId]: {
          ...(formData[appointmentId] || {}),
          medicines: [{ name: "", dosage: "", duration: "" }],
          notes: "",
        },
      });
      setValidationStates({ ...validationStates, [formKey]: false });
      setOpenForms((prev) => ({ ...prev, [formKey]: false }));

      fetchQueue();
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Failed to add prescription.");
    }
  };

  const handleReportSubmit = async (e, appointmentId) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formKey = `${appointmentId}_report`;

    setValidationStates({ ...validationStates, [formKey]: true });

    if (form.checkValidity() === false) {
      e.stopPropagation();
      return;
    }

    const data = formData[appointmentId] || {};

    try {
      setErrorMsg("");
      await addReport(appointmentId, {
        diagnosis: data.diagnosis,
        tests: data.testRecommended || data.tests,
        remarks: data.remarks,
      });

      setSuccessMsg("Report added successfully.");

      setFormData({
        ...formData,
        [appointmentId]: {
          ...(formData[appointmentId] || {}),
          diagnosis: "",
          tests: "",
          remarks: "",
        },
      });
      setValidationStates({ ...validationStates, [formKey]: false });
      setOpenForms((prev) => ({ ...prev, [formKey]: false }));

      fetchQueue();
    } catch (err) {
      setErrorMsg(err.response?.data?.message || "Failed to add report.");
    }
  };

  return (
    <div>
      <h3 className="mb-4 fw-bold text-dark border-bottom pb-2">
        Doctor Queue
      </h3>

      {errorMsg && (
        <div className="alert alert-danger shadow-sm py-2">{errorMsg}</div>
      )}
      {successMsg && (
        <div className="alert alert-success shadow-sm py-2">{successMsg}</div>
      )}

      {loading ? (
        <div className="text-center mt-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <div className="card shadow-sm border-0 overflow-hidden">
          <div className="table-responsive">
            <table className="table table-bordered mb-0 align-middle">
              <thead className="table-dark">
                <tr>
                  <th className="px-3" style={{ width: "10%" }}>
                    Token
                  </th>
                  <th className="px-3" style={{ width: "20%" }}>
                    Patient
                  </th>
                  <th className="px-3" style={{ width: "15%" }}>
                    Status
                  </th>
                  <th className="px-3" style={{ width: "55%" }}>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {queue.length > 0 ? (
                  queue.map((q) => {
                    const id = q.appointmentId;
                    const preVal = validationStates[`${id}_prescription`];
                    const repVal = validationStates[`${id}_report`];
                    const preOpen = openForms[`${id}_prescription`];
                    const repOpen = openForms[`${id}_report`];

                    const currentMedicines = formData[id]?.medicines || [
                      { name: "", dosage: "", duration: "" },
                    ];

                    return (
                      <tr key={q.id}>
                        <td className="px-3 fw-bold">{q.tokenNumber}</td>
                        <td className="px-3">{q.patientName}</td>
                        <td className="px-3">
                          <span
                            className={`badge ${q.status === "in_progress" ? "bg-primary" : q.status === "done" ? "bg-success" : "bg-warning text-dark"}`}
                          >
                            {q.status.replace("_", " ")}
                          </span>
                        </td>
                        <td className="px-3 py-3">
                          {(q.status === "in_progress" ||
                            q.status === "done") && (
                            <div className="d-flex flex-column gap-3">
                              <div className="d-flex gap-2">
                                <button
                                  className={`btn btn-sm ${preOpen ? "btn-primary" : "btn-outline-primary"} fw-semibold px-3`}
                                  onClick={() => toggleForm(id, "prescription")}
                                >
                                  {preOpen
                                    ? "Hide Prescription"
                                    : "+ Add Prescription"}
                                </button>
                                <button
                                  className={`btn btn-sm ${repOpen ? "btn-success" : "btn-outline-success"} fw-semibold px-3`}
                                  onClick={() => toggleForm(id, "report")}
                                >
                                  {repOpen
                                    ? "Hide Medical Report"
                                    : "+ Add Medical Report"}
                                </button>
                              </div>

                              {(preOpen || repOpen) && (
                                <div className="row g-3">
                                  {/* Prescription Form */}
                                  {preOpen && (
                                    <div
                                      className={`col-12 ${preOpen && repOpen ? "col-md-6 border-end" : "col-md-8"}`}
                                    >
                                      <h6 className="fw-semibold mb-3 text-secondary border-bottom pb-1">
                                        Prescription
                                      </h6>
                                      <form
                                        noValidate
                                        className={
                                          preVal ? "was-validated" : ""
                                        }
                                        onSubmit={(e) =>
                                          handlePrescriptionSubmit(e, id)
                                        }
                                      >
                                        {currentMedicines.map((med, index) => (
                                          <div
                                            key={index}
                                            className="mb-2 p-2 border rounded bg-light position-relative"
                                          >
                                            {currentMedicines.length > 1 && (
                                              <button
                                                type="button"
                                                className="btn-close btn-close-sm position-absolute top-0 end-0 m-1 pt-2 pe-3"
                                                style={{ fontSize: "0.6rem" }}
                                                onClick={() =>
                                                  removeMedicineField(id, index)
                                                }
                                                aria-label="Remove"
                                              ></button>
                                            )}
                                            <div className="mb-2 mt-1">
                                              <input
                                                className="form-control form-control-sm"
                                                placeholder="Medicine Name*"
                                                required
                                                value={med.name}
                                                onChange={(e) =>
                                                  handleMedicineChange(
                                                    id,
                                                    index,
                                                    "name",
                                                    e.target.value,
                                                  )
                                                }
                                              />
                                            </div>
                                            <div className="mb-2">
                                              <input
                                                className="form-control form-control-sm"
                                                placeholder="Dosage*"
                                                required
                                                value={med.dosage}
                                                onChange={(e) =>
                                                  handleMedicineChange(
                                                    id,
                                                    index,
                                                    "dosage",
                                                    e.target.value,
                                                  )
                                                }
                                              />
                                            </div>
                                            <div className="mb-0">
                                              <input
                                                className="form-control form-control-sm"
                                                placeholder="Duration*"
                                                required
                                                value={med.duration}
                                                onChange={(e) =>
                                                  handleMedicineChange(
                                                    id,
                                                    index,
                                                    "duration",
                                                    e.target.value,
                                                  )
                                                }
                                              />
                                            </div>
                                          </div>
                                        ))}

                                        <div className="mb-3 text-end">
                                          <button
                                            type="button"
                                            className="btn btn-sm btn-outline-primary py-0 px-2 fw-semibold"
                                            onClick={() => addMedicineField(id)}
                                          >
                                            + Add Medicine
                                          </button>
                                        </div>

                                        <div className="mb-3">
                                          <input
                                            className="form-control form-control-sm"
                                            placeholder="Notes (Optional)"
                                            value={formData[id]?.notes || ""}
                                            onChange={(e) =>
                                              handleChange(
                                                id,
                                                "notes",
                                                e.target.value,
                                              )
                                            }
                                          />
                                        </div>
                                        <button
                                          type="submit"
                                          className="btn btn-sm btn-primary w-100 fw-bold"
                                        >
                                          Save Prescription
                                        </button>
                                      </form>
                                    </div>
                                  )}

                                  {/* Report Form */}
                                  {repOpen && (
                                    <div
                                      className={`col-12 ${preOpen && repOpen ? "col-md-6" : "col-md-8"}`}
                                    >
                                      <h6 className="fw-semibold mb-3 text-secondary border-bottom pb-1">
                                        Medical Report
                                      </h6>
                                      <form
                                        noValidate
                                        className={
                                          repVal ? "was-validated" : ""
                                        }
                                        onSubmit={(e) =>
                                          handleReportSubmit(e, id)
                                        }
                                      >
                                        <div className="mb-2">
                                          <input
                                            className="form-control form-control-sm"
                                            placeholder="Diagnosis*"
                                            required
                                            value={
                                              formData[id]?.diagnosis || ""
                                            }
                                            onChange={(e) =>
                                              handleChange(
                                                id,
                                                "diagnosis",
                                                e.target.value,
                                              )
                                            }
                                          />
                                        </div>
                                        <div className="mb-2">
                                          <input
                                            className="form-control form-control-sm"
                                            placeholder="Tests Recommended (Optional)"
                                            value={formData[id]?.tests || ""}
                                            onChange={(e) =>
                                              handleChange(
                                                id,
                                                "tests",
                                                e.target.value,
                                              )
                                            }
                                          />
                                        </div>
                                        <div className="mb-2">
                                          <input
                                            className="form-control form-control-sm"
                                            placeholder="Remarks (Optional)"
                                            value={formData[id]?.remarks || ""}
                                            onChange={(e) =>
                                              handleChange(
                                                id,
                                                "remarks",
                                                e.target.value,
                                              )
                                            }
                                          />
                                        </div>
                                        <button
                                          type="submit"
                                          className="btn btn-sm btn-success w-100 fw-bold"
                                        >
                                          Save Report
                                        </button>
                                      </form>
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          )}

                          {q.status === "waiting" && (
                            <div className="text-muted fst-italic py-2">
                              Please wait until patient status becomes
                              'in-progress'.
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center py-5 text-muted">
                      No patients in queue today.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default DoctorQueue;
