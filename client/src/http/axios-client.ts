import axios from "axios";
import { ENDPOINT_ADDRESS } from "../utils";

const $api = axios.create({
  withCredentials: true,
  baseURL: ENDPOINT_ADDRESS,
});

$api.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${localStorage.getItem("token")}`;
  return config;
});

export default $api;
