import axios from "axios";

const api = axios.create({
  baseURL: "http://192.168.15.100:8000/api",
});

export default api;
export async function enviarChecklist(dados, token) {
  return api.post('/checklist', dados, {
    headers: { Authorization: `Bearer ${token}` }
  });
}