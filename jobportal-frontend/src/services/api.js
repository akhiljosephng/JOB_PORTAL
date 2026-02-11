// All backend API requests are here
const API_URL = "http://127.0.0.1:8000/api/";

export const getJobs = async () => {
  const response = await fetch(API_URL + "jobs/");
  return response.json();
};

export const addJob = async (job) => {
  const response = await fetch(API_URL + "jobs/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + localStorage.getItem("token") || "",
    },
    body: JSON.stringify(job),
  });
  return response.json();
};

export const loginUser = async (data) => {
  const response = await fetch(API_URL + "login/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return response.json();
};

export const applyJob = async (formData) => {
  const response = await fetch(API_URL + "apply-job/", {
    method: "POST",
    body: formData,
  });

  return response.json();
};
