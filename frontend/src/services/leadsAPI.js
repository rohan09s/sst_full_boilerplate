import axios from "axios";

export const fetchLeads = async () => {
  const res = await axios.get("http://localhost:5000/api/fake-leads");
  return res.data;
};