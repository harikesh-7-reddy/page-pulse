import axios from "axios";

export const auditWebsite = (url) =>
    axios.post("http://localhost:5000/api/audit", {
        url,
    });