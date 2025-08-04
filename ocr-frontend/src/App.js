// import "./App.css";
// import React, { useState } from "react";
// import axios from "axios";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableRow,
//   Paper,
//   Typography,
//   TableHead,
//   Button,
//   TextField,
// } from "@mui/material";

// function App() {
//   const [file, setFile] = useState(null);
//   const [file2, setFile2] = useState(null);
//   const [data, setData] = useState(null);
//   const [rows, setRows] = useState([]);
//   const [editRowId, setEditRowId] = useState(null);
//   const [rejectedData, setRejectedData] = useState([]);

//   const handleUpload = async () => {
//     const formData = new FormData();
//     formData.append("image", file);

//     try {
//       const res = await axios.post("http://localhost:5000/api/ocr", formData);
//       const data = res.data.fields;

//       const endValue = (cassette) => parseInt(cassette?.end || 0);
//       const getCashByDenom = (cassette) =>
//         endValue(cassette) * parseInt(cassette?.denom || 0);

//       let cash100 = 0,
//         cash200 = 0,
//         cash500 = 0;

//       [data.cassette2, data.cassette3, data.cassette4].forEach((cassette) => {
//         const denom = parseInt(cassette?.denom || 0);
//         const amount = getCashByDenom(cassette);
//         if (denom === 100) cash100 += amount;
//         else if (denom === 200) cash200 += amount;
//         else if (denom === 500) cash500 += amount;
//       });

//       data.cassette2.amount = getCashByDenom(data.cassette2);
//       data.cassette3.amount = getCashByDenom(data.cassette3);
//       data.cassette4.amount = getCashByDenom(data.cassette4);
//       data.totalAmount = cash100 + cash200 + cash500;

//       setData(data);

//       const newRow = {
//         id: rows.length + 1,
//         date: data.date || "N/A",
//         atmId: data.atmId || "N/A",
//         atmName: data.location || "N/A",
//         cash100,
//         cash200,
//         cash500,
//         total: data.totalAmount,
//       };

//       setRows((prevRows) => [...prevRows, newRow]);
//     } catch (error) {
//       console.error("Error uploading file:", error);
//     }
//   };

//   const handleSubmit = async () => {
//     const formData = new FormData();
//     formData.append("image", file2);

//     try {
//       const res = await axios.post("http://localhost:5000/api/ocr", formData);
//       const data = res.data.fields;

//       const endValue = (cassette) => parseInt(cassette?.end || 0);
//       const getCashByDenom = (cassette) =>
//         endValue(cassette) * parseInt(cassette?.denom || 0);

//       let cash100 = 0,
//         cash200 = 0,
//         cash500 = 0;

//       [data.cassette2, data.cassette3, data.cassette4].forEach((cassette) => {
//         const denom = parseInt(cassette?.denom || 0);
//         const amount = getCashByDenom(cassette);
//         if (denom === 100) cash100 += amount;
//         else if (denom === 200) cash200 += amount;
//         else if (denom === 500) cash500 += amount;
//       });

//       data.cassette2.amount = getCashByDenom(data.cassette2);
//       data.cassette3.amount = getCashByDenom(data.cassette3);
//       data.cassette4.amount = getCashByDenom(data.cassette4);
//       data.totalAmount = cash100 + cash200 + cash500;

//       // Do NOT setData(data) here — prevents showing under rejected slip section

//       const newRow = {
//         id: rows.length + 1,
//         date: data.date || "N/A",
//         atmId: data.atmId || "N/A",
//         atmName: data.location || "N/A",
//         cash100,
//         cash200,
//         cash500,
//         total: data.totalAmount,
//       };

//       setRows((prevRows) => [...prevRows, newRow]);
//     } catch (error) {
//       console.error("Second Upload OCR failed:", error);
//     }
//   };

//   const handleInputChange = (event, id, fieldName) => {
//     const newValue = event.target.value;
//     const updatedRows = rows.map((row) => {
//       if (row.id === id) {
//         const updatedRow = { ...row, [fieldName]: newValue };
//         if (["cash100", "cash200", "cash500"].includes(fieldName)) {
//           const total = ["cash100", "cash200", "cash500"].reduce(
//             (sum, key) => sum + (parseInt(updatedRow[key]) || 0),
//             0
//           );
//           updatedRow.total = total.toString();
//         }
//         return updatedRow;
//       }
//       return row;
//     });
//     setRows(updatedRows);
//   };

//   return (
//     <div style={{ padding: "2rem" }}>
//       <div style={{ display: "flex", gap: "5rem" }}>
//         <div>
//           <Typography variant="h4" gutterBottom>
//             ATM Slip OCR & Indent Form
//           </Typography>

//           <input
//             type="file"
//             accept="image/*"
//             onChange={(e) => setFile(e.target.files[0])}
//           />
//           <Button
//             variant="contained"
//             color="primary"
//             onClick={handleUpload}
//             sx={{ m: 2 }}
//           >
//             Upload & Extract
//           </Button>

//           {data && (
//             <Paper sx={{ p: 2, mb: 4 }}>
//               <Typography variant="h6">OCR Data</Typography>
//               <Typography>ATM ID: {data.atmId}</Typography>
//               <Typography>Date: {data.date}</Typography>
//               <Typography>Time: {data.time}</Typography>
//               <Typography>Location: {data.location}</Typography>
//               {[2, 3, 4].map((num) => {
//                 const cassette = data[`cassette${num}`];
//                 return (
//                   <Typography key={num}>
//                     Cassette {num}: Denom: {cassette?.denom}, BEG:{" "}
//                     {cassette?.beg}, END: {cassette?.end}, Amount: ₹
//                     {cassette?.amount}
//                   </Typography>
//                 );
//               })}
//               <Typography variant="subtitle1">
//                 Grand Total: ₹{data.totalAmount}
//               </Typography>
//             </Paper>
//           )}
//         </div>

//         <div>
//           <Typography variant="h4" gutterBottom>
//             📃 ATM Slip REJECTED Reader
//           </Typography>
//           <input type="file" onChange={(e) => setFile2(e.target.files[0])} />
//           <Button
//             variant="contained"
//             color="primary"
//             onClick={handleSubmit}
//             sx={{ m: 2 }}
//           >
//             Upload & Extract
//           </Button>
//         </div>
//       </div>

//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>Date</TableCell>
//               <TableCell>ATM ID</TableCell>
//               <TableCell>ATM Name</TableCell>
//               <TableCell>100</TableCell>
//               <TableCell>200</TableCell>
//               <TableCell>500</TableCell>
//               <TableCell>Total</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {rows.map((row) => (
//               <TableRow key={row.id}>
//                 <TableCell>{row.date}</TableCell>
//                 <TableCell>{row.atmId}</TableCell>
//                 <TableCell>{row.atmName}</TableCell>
//                 {["cash100", "cash200", "cash500"].map((key) => (
//                   <TableCell key={key}>
//                     {editRowId === row.id ? (
//                       <TextField
//                         value={row[key]}
//                         onChange={(e) => handleInputChange(e, row.id, key)}
//                         variant="standard"
//                       />
//                     ) : (
//                       row[key]
//                     )}
//                   </TableCell>
//                 ))}
//                 <TableCell>{row.total}</TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>
//     </div>
//   );
// }

// export default App;

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableRow,
//   Paper,
//   Typography,
//   TableHead,
//   Button,
//   TextField,
// } from "@mui/material";

// function App() {
//   const [balance, setBalance] = useState(0); // Initial balance from backend
//   const [file, setFile] = useState(null);
//   const [data, setData] = useState(null);
//   const [rows, setRows] = useState([]);
//   const [slipAmount, setSlipAmount] = useState("");
//   const [description, setDescription] = useState("");
//   const [message, setMessage] = useState("");

//   // Fetch balance on mount
//   useEffect(() => {
//     fetchBalance();
//   }, []);

//   const fetchBalance = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/getBalance");
//       setBalance(res.data.amount);
//     } catch (err) {
//       console.error("Failed to fetch balance:", err);
//     }
//   };

//   const handleUpload = async () => {
//     const formData = new FormData();
//     formData.append("image", file);

//     try {
//       const res = await axios.post("http://localhost:5000/api/ocr", formData);
//       const data = res.data.fields;

//       const endValue = (cassette) => parseInt(cassette?.end || 0);
//       const getCashByDenom = (cassette) =>
//         endValue(cassette) * parseInt(cassette?.denom || 0);

//       let cash100 = 0,
//         cash200 = 0,
//         cash500 = 0;

//       [data.cassette2, data.cassette3, data.cassette4].forEach((cassette) => {
//         const denom = parseInt(cassette?.denom || 0);
//         const amount = getCashByDenom(cassette);
//         if (denom === 100) cash100 += amount;
//         else if (denom === 200) cash200 += amount;
//         else if (denom === 500) cash500 += amount;
//       });

//       data.cassette2.amount = getCashByDenom(data.cassette2);
//       data.cassette3.amount = getCashByDenom(data.cassette3);
//       data.cassette4.amount = getCashByDenom(data.cassette4);
//       data.totalAmount = cash100 + cash200 + cash500;

//       setData(data);

//       const newRow = {
//         id: rows.length + 1,
//         date: data.date || "N/A",
//         atmId: data.atmId || "N/A",
//         atmName: data.location || "N/A",
//         cash100,
//         cash200,
//         cash500,
//         total: data.totalAmount,
//       };

//       setRows((prevRows) => [...prevRows, newRow]);
//     } catch (error) {
//       console.error("Error uploading file:", error);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!slipAmount || isNaN(slipAmount)) {
//       setMessage("Please enter a valid amount.");
//       return;
//     }

//     try {
//       const res = await axios.post("http://localhost:5000/uploadSlip", {
//         slipAmount: Number(slipAmount),
//         description,
//       });

//       if (res.data.success) {
//         setBalance(res.data.newBalance);
//         setSlipAmount("");
//         setDescription("");
//         setMessage("Slip uploaded successfully!");
//       } else {
//         setMessage("Error: " + res.data.message);
//       }
//     } catch (err) {
//       console.error(err);
//       setMessage("Error uploading slip.");
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <h1>💳 ATM Project</h1>
//       <h2>💰 Current Balance: ₹{balance}</h2>

//       <form onSubmit={handleSubmit} style={styles.form}>
//         {/* <input
//           type="number"
//           placeholder="Enter Slip Amount"
//           value={slipAmount}
//           onChange={(e) => setSlipAmount(e.target.value)}
//           style={styles.input}
//         />
//         <input
//           type="text"
//           placeholder="Description (optional)"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//           style={styles.input}
//         /> */}
//         <input
//           type="file"
//           accept="image/*"
//           onChange={(e) => setFile(e.target.files[0])}
//         />
//         <Button
//           variant="contained"
//           color="primary"
//           onClick={handleUpload}
//           sx={{ m: 2 }}
//         >
//           Upload
//         </Button>
//       </form>

//       {message && <p style={styles.message}>{message}</p>}

//     </div>
//   );
// }

// const styles = {
//   container: {
//     textAlign: "center",
//     padding: "40px",
//     fontFamily: "Arial",
//   },
//   form: {
//     marginTop: "20px",
//   },
//   input: {
//     padding: "10px",
//     margin: "10px",
//     fontSize: "16px",
//     width: "250px",
//   },
//   button: {
//     padding: "10px 20px",
//     fontSize: "16px",
//     backgroundColor: "#28a745",
//     color: "white",
//     border: "none",
//     borderRadius: "5px",
//   },
//   message: {
//     marginTop: "15px",
//     fontWeight: "bold",
//     color: "#007bff",
//   },
// };

// export default App;

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableRow,
//   Paper,
//   Typography,
//   TableHead,
//   Button,
// } from "@mui/material";

// function App() {
//   const [balance, setBalance] = useState(0);
//   const [file, setFile] = useState(null);
//   const [data, setData] = useState(null);
//   const [rows, setRows] = useState([]);
//   const [imageURL, setImageURL] = useState(null);

//   useEffect(() => {
//     fetchBalance();
//   }, []);

//   const fetchBalance = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/getBalance");
//       setBalance(res.data.amount);
//     } catch (err) {
//       console.error("Failed to fetch balance:", err);
//     }
//   };

//   const handleUpload = async () => {
//     const formData = new FormData();
//     formData.append("image", file);

//     try {
//       const res = await axios.post("http://localhost:5000/api/ocr", formData);
//       const data = res.data.fields;

//       const endValue = (cassette) => parseInt(cassette?.end || 0);
//       const getCashByDenom = (cassette) =>
//         endValue(cassette) * parseInt(cassette?.denom || 0);

//       let cash100 = 0,
//         cash200 = 0,
//         cash500 = 0;

//       [data.cassette2, data.cassette3, data.cassette4].forEach((cassette) => {
//         const denom = parseInt(cassette?.denom || 0);
//         const amount = getCashByDenom(cassette);
//         if (denom === 100) cash100 += amount;
//         else if (denom === 200) cash200 += amount;
//         else if (denom === 500) cash500 += amount;
//       });

//       const slipTotal = cash100 + cash200 + cash500;
//       const grandTotal = balance - slipTotal;

//       setImageURL(URL.createObjectURL(file));
//       setData(data);

//       const now = new Date();

//       const newRow = {
//         id: rows.length + 1,
//         date: now.toLocaleDateString(),
//         time: now.toLocaleTimeString(),
//         atmId: data.atmId || "N/A",
//         location: data.location || "N/A",
//         cash100,
//         cash200,
//         cash500,
//         total: slipTotal,
//         diff: grandTotal,
//       };

//       setRows((prev) => [...prev, newRow]);

//       // Optional: auto update balance
//       setBalance(grandTotal);
//     } catch (error) {
//       console.error("Error uploading file:", error);
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <h1>💳 ATM Dashboard</h1>
//       <h2>💰 Current Balance: ₹{balance}</h2>

//       <input
//         type="file"
//         accept="image/*"
//         onChange={(e) => setFile(e.target.files[0])}
//       />
//       <Button
//         variant="contained"
//         color="primary"
//         onClick={handleUpload}
//         sx={{ m: 2 }}
//       >
//         Upload Slip
//       </Button>

//       {/* Image Preview */}
//       {imageURL && (
//         <div style={{ marginTop: "20px" }}>
//           <Typography variant="h6">🧾 Uploaded Slip:</Typography>
//           <img
//             src={imageURL}
//             alt="Slip"
//             style={{ width: "300px", border: "1px solid #ccc", marginTop: "10px" }}
//           />
//         </div>
//       )}

//       {/* Data Table */}
//       {rows.length > 0 && (
//         <TableContainer component={Paper} sx={{ marginTop: "30px" }}>
//           <Table>
//             <TableHead>
//               <TableRow>
//                 <TableCell><b>Date</b></TableCell>
//                 <TableCell><b>Time</b></TableCell>
//                 <TableCell><b>ATM ID</b></TableCell>
//                 <TableCell><b>Location</b></TableCell>
//                 <TableCell><b>100</b></TableCell>
//                 <TableCell><b>200</b></TableCell>
//                 <TableCell><b>500</b></TableCell>
//                 <TableCell><b>Total</b></TableCell>
//                 <TableCell><b>SlipTotal - GrandTotal</b></TableCell>
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {rows.map((row) => (
//                 <TableRow key={row.id}>
//                   <TableCell>{row.date}</TableCell>
//                   <TableCell>{row.time}</TableCell>
//                   <TableCell>{row.atmId}</TableCell>
//                   <TableCell>{row.location}</TableCell>
//                   <TableCell>₹{row.cash100}</TableCell>
//                   <TableCell>₹{row.cash200}</TableCell>
//                   <TableCell>₹{row.cash500}</TableCell>
//                   <TableCell>₹{row.total}</TableCell>
//                   <TableCell>₹{row.diff}</TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </TableContainer>
//       )}
//     </div>
//   );
// }

// const styles = {
//   container: {
//     textAlign: "center",
//     padding: "40px",
//     fontFamily: "Arial",
//   },
// };

// export default App;

// import "./App.css";

// import React, { useState } from "react";
// import axios from "axios";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableRow,
//   Paper,
//   Typography,
//   TableHead,
//   Button,
//   TextField,
// } from "@mui/material";

// function App() {
//   const [file, setFile] = useState(null);
//   const [rejectedSlipFile, setRejectedSlipFile] = useState(null);
//   const [data, setData] = useState(null);
//   const [rows, setRows] = useState([]);
//   const [editRowId, setEditRowId] = useState(null);
//   const [mainSlipFile, setMainSlipFile] = useState(null);
//   const [mainData, setMainData] = useState(null);
//   const processMainOCRResponse = (data) => {
//     const endValue = (cassette) => parseInt(cassette?.end || 0);
//     const getCashByDenom = (cassette) =>
//       endValue(cassette) * parseInt(cassette?.denom || 0);
//     let cash100 = 0,
//       cash200 = 0,
//       cash500 = 0;
//     [data.cassette2, data.cassette3, data.cassette4].forEach((cassette) => {
//       const denom = parseInt(cassette?.denom || 0);
//       const amount = getCashByDenom(cassette);
//       if (denom === 100) cash100 += amount;
//       else if (denom === 200) cash200 += amount;
//       else if (denom === 500) cash500 += amount;
//     });
//     return {
//       data: {
//         ...data,
//         cassette2: {
//           ...data.cassette2,
//           amount: getCashByDenom(data.cassette2),
//         },
//         cassette3: {
//           ...data.cassette3,
//           amount: getCashByDenom(data.cassette3),
//         },
//         cassette4: {
//           ...data.cassette4,
//           amount: getCashByDenom(data.cassette4),
//         },
//         totalAmount: cash100 + cash200 + cash500,
//       },
//       cash100,
//       cash200,
//       cash500,
//     };
//   };
//   // const uploadHandler = async (file, endpoint, type) => {
//   //   if (!file) return alert("Please choose a file first");
//   //   const formData = new FormData();
//   //   formData.append("image", file);
//   //   try {
//   //     const res = await axios.post(endpoint, formData);
//   //     const data = res.data.fields;
//   //     if (type === "main") {
//   //       const parsed = processMainOCRResponse(data);
//   //       setMainData(parsed.data);
//   //       const newRow = {
//   //         id: rows.length + 1,
//   //         date: parsed.data.date || "N/A",
//   //         atmId: parsed.data.atmId || "N/A",
//   //         atmName: parsed.data.location || "N/A",
//   //         cash100: parsed.cash100,
//   //         cash200: parsed.cash200,
//   //         cash500: parsed.cash500,
//   //         total: parsed.data.totalAmount,
//   //         rejected: 0, // <-- Add this
//   //       };

//   //       setRows((prevRows) => [...prevRows, newRow]);
//   //     } else {
//   //       const totalRejected =
//   //         parseInt(data?.cassettes?.cassette2?.rejected || 0) +
//   //         parseInt(data?.cassettes?.cassette3?.rejected || 0) +
//   //         parseInt(data?.cassettes?.cassette4?.rejected || 0);

//   //       setRejectedData(data);

//   //       // ➕ Add rejected value to the latest row in the table
//   //       setRows((prevRows) => {
//   //         const updated = [...prevRows];
//   //         if (updated.length > 0) {
//   //           updated[updated.length - 1].rejected = totalRejected;
//   //         }
//   //         return updated;
//   //       });
//   //     }
//   //   } catch (error) {
//   //     alert("Upload or OCR failed. Check the image clarity.");
//   //     console.error("OCR error:", error);
//   //   }
//   // };

//   const uploadHandler = async (file, endpoint, type) => {
//     if (!file) return alert("Please choose a file first");
//     const formData = new FormData();
//     formData.append("image", file);

//     try {
//       const res = await axios.post(endpoint, formData);
//       const data = res.data.fields;

//       if (type === "main") {
//         const parsed = processMainOCRResponse(data);
//         setMainData(parsed.data);

//         const newRow = {
//           id: rows.length + 1,
//           date: parsed.data.date || "N/A",
//           atmId: parsed.data.atmId || "N/A",
//           atmName: parsed.data.location || "N/A",
//           cash100: parsed.cash100,
//           cash200: parsed.cash200,
//           cash500: parsed.cash500,
//           total: parsed.data.totalAmount,
//           rejected: 0,
//         };

//         setRows((prevRows) => [...prevRows, newRow]);
//       } else {
//         console.log("🧠 Rejected OCR data:", JSON.stringify(data, null, 2));

//         const totalRejected =
//           parseInt(data?.cassettes?.cassette2?.rejected || 0) +
//           parseInt(data?.cassettes?.cassette3?.rejected || 0) +
//           parseInt(data?.cassettes?.cassette4?.rejected || 0);

//         setRejectedData(data);

//         setRows((prevRows) => {
//           const updated = [...prevRows];
//           if (updated.length > 0) {
//             updated[updated.length - 1].rejected = totalRejected;
//           }
//           return updated;
//         });
//       }
//     } catch (error) {
//       alert("Upload or OCR failed. Check the image clarity.");
//       console.error("OCR error:", error);
//     }
//   };

//   const [showForm, setShowForm] = useState(false);
//   // const [file, setFile] = useState(null);
//   const [rejectedData, setRejectedData] = useState([]);

//   const handleUpload = async () => {
//     const formData = new FormData();
//     formData.append("image", file);

//     try {
//       const res = await axios.post("http://localhost:5000/api/ocr", formData);
//       // const res = await axios.post("http://192.168.0.108:5000/api/ocr", formData);

//       const data = res.data.fields;

//       // ✅ Use END only for calculation
//       const endValue = (cassette) => parseInt(cassette?.end || 0);

//       const cash100 = endValue(data.cassette2) * 100;
//       const cash500 = endValue(data.cassette3) * 500;
//       const cash200 = endValue(data.cassette4) * 200;
//       const total = cash100 + cash200 + cash500;

//       // Assign amount to each cassette
//       data.cassette2.amount = cash100;
//       data.cassette3.amount = cash500;
//       data.cassette4.amount = cash200;
//       data.totalAmount = total;

//       setData(data); // Store for Typography display

//       const newRow = {
//         id: rows.length + 1,
//         date: data.date || "N/A",
//         atmId: data.atmId || "N/A",
//         atmName: data.location || "N/A",
//         cash100,
//         cash200,
//         cash500,
//         total,
//       };

//       setRows((prevRows) => [...prevRows, newRow]);
//     } catch (error) {
//       console.error("Error uploading file:", error);
//     }
//   };

//   const handleInputChange = (event, id, fieldName) => {
//     const newValue = event.target.value;
//     const updatedRows = rows.map((row) => {
//       if (row.id === id) {
//         const updatedRow = { ...row, [fieldName]: newValue };
//         if (["cash100", "cash200", "cash500"].includes(fieldName)) {
//           const total = ["cash100", "cash200", "cash500"].reduce(
//             (sum, key) => sum + (parseInt(updatedRow[key]) || 0),
//             0
//           );
//           updatedRow.total = total.toString();
//         }
//         return updatedRow;
//       }
//       return row;
//     });
//     setRows(updatedRows);
//   };

//   return (
//     <div style={{ padding: "2rem" }}>
//       <div style={{ display: "flex", gap: "5rem" }}>
//         {/*  Slip Upload */}
//         <div>
//           <Typography variant="h4" gutterBottom>
//             ATM Slip OCR & Indent Form
//           </Typography>

//           <input
//             type="file"
//             accept="image/*"
//             onChange={(e) => setFile(e.target.files[0])}
//           />
//           <Button
//             variant="contained"
//             color="primary"
//             onClick={handleUpload}
//             sx={{ m: 2 }}
//           >
//             Upload & Extract
//           </Button>

//           {data && (
//             <Paper sx={{ p: 2, mb: 4 }}>
//               <Typography variant="h6">OCR Data</Typography>
//               <Typography>Date: {data.date}</Typography>
//               <Typography>Time: {data.time}</Typography>
//               <Typography>ATM ID: {data.atmId}</Typography>
//               <Typography>Location: {data.location}</Typography>
//               {[2, 3, 4].map((num) => {
//                 const cassette = data[`cassette${num}`];
//                 return (
//                   <Typography key={num}>
//                     Cassette {num}: Denom: {cassette?.denom}, BEG:{" "}
//                     {cassette?.beg}, END: {cassette?.end}, Amount: ₹
//                     {cassette?.amount}
//                   </Typography>
//                 );
//               })}
//               <Typography variant="subtitle1">
//                 Grand Total: ₹{data.totalAmount}
//               </Typography>
//             </Paper>
//           )}
//         </div>

//         {/* Rejected Slip Upload */}
//         <div>
//           <Typography variant="h4" gutterBottom>
//             ATM Slip REJECTED Reader
//           </Typography>
//           <input
//             type="file"
//             accept="image/*"
//             onChange={(e) => setRejectedSlipFile(e.target.files[0])}
//           />
//           <Button
//             variant="contained"
//             color="secondary"
//             onClick={() =>
//               uploadHandler(
//                 rejectedSlipFile,
//                 "http://localhost:5000/api/rejected",
//                 // "http://192.168.0.108:5000/api/ocr/rejected",
//                 "rejected"
//               )
//             }
//             sx={{ m: 2 }}
//           >
//             Upload & Extract Rejected Slip
//           </Button>
//           {/* {rejectedData && (
//             <Paper sx={{ p: 2, mb: 4 }}>
//               <Typography variant="h6">Rejected Slip OCR</Typography>
//               <Typography>Date: {rejectedData.date}</Typography>
//               <Typography>Time: {rejectedData.time}</Typography>
//               <Typography>Last Cleared: {rejectedData.lastCleared}</Typography>
//               {[2, 3, 4].map((num) => {
//                 const c = rejectedData.cassettes?.[`cassette${num}`] || {};
//                 return (
//                   <div key={num} style={{ marginBottom: "1rem" }}>
//                     <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
//                       Cassette {num}
//                     </Typography>
//                     <Typography variant="body2">
//                       Rejected: {c?.rejected || 0}
//                     </Typography>
//                     <Typography variant="body2">
//                       Remaining: {c?.remaining || 0}
//                     </Typography>
//                     <Typography variant="body2">
//                       Dispensed: {c?.dispensed || 0}
//                     </Typography>
//                     <Typography variant="body2">
//                       Total: {c?.total || 0}
//                     </Typography>
//                   </div>
//                 );
//               })}
//             </Paper>
//           )} */}
//           {/* {rejectedData.cassettes?.map((c, index) => (
//             <div key={index} style={{ marginBottom: "1rem" }}>
//               <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
//                 Cassette {c.cassette}
//               </Typography>
//               <Typography variant="body2">Rejected: {c.rejected}</Typography>
//               <Typography variant="body2">Remaining: {c.remaining}</Typography>
//               <Typography variant="body2">Dispensed: {c.dispensed}</Typography>
//               <Typography variant="body2">Total: {c.total}</Typography>
//             </div>
//           ))} */}

//           {/* {rejectedData.cassettes &&
//             Object.entries(rejectedData.cassettes).map(([key, c]) => (
//               <div key={key} style={{ marginBottom: "1rem" }}>
//                 <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
//                   {key.replace("cassette", "Cassette ")}
//                 </Typography>
//                 <Typography variant="body2">Rejected: {c.rejected}</Typography>
//                 <Typography variant="body2">
//                   Remaining: {c.remaining}
//                 </Typography>
//                 <Typography variant="body2">
//                   Dispensed: {c.dispensed}
//                 </Typography>
//                 <Typography variant="body2">Total: {c.total}</Typography>
//               </div>
//             ))} */}
//           {/* {rejectedData.cassettes &&
//             Object.entries(rejectedData.cassettes).map(([key, c]) => (
//               <Paper
//                 key={key}
//                 sx={{
//                   p: 2,
//                   mb: 2,
//                   backgroundColor: "#f5f5f5",
//                   borderRadius: 2,
//                 }}
//                 elevation={3}
//               >
//                 <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
//                   {key.replace("cassette", "Cassette ")}
//                 </Typography>
//                 <Typography>Rejected: {c.rejected}</Typography>
//                 <Typography>Remaining: {c.remaining}</Typography>
//                 <Typography>Dispensed: {c.dispensed}</Typography>
//                 <Typography>Total: {c.total}</Typography>
//               </Paper>
//             ))} */}
//             {/* ////////////main////////// */}
//           {rejectedData?.cassettes &&
//             Object.entries(rejectedData.cassettes).map(([cassette, values]) => {
//               if (cassette === "cassette1") return null;

//               return (
//                 <div key={cassette}>
//                   <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
//                     {cassette.replace("cassette", "Cassette ")}
//                   </Typography>
//                   <Typography>Rejected: {values.rejected ?? 0}</Typography>
//                   <Typography>Remaining: {values.remaining ?? 0}</Typography>
//                   <Typography>Dispensed: {values.dispensed ?? 0}</Typography>
//                   <Typography>Total: {values.total ?? 0}</Typography>
//                 </div>
//               );
//             })}
//             {/* ////////////main////////////// */}
//         </div>
//       </div>
//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow>
//               <TableCell>Date</TableCell>
//               <TableCell>ATM ID</TableCell>
//               <TableCell>ATM Name</TableCell>
//               <TableCell>100</TableCell>
//               <TableCell>200</TableCell>
//               <TableCell>500</TableCell>
//               <TableCell>Total</TableCell>
//               <TableCell>Rejected</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {rows.map((row) => (
//               <TableRow key={row.id}>
//                 <TableCell>{row.date || "N/A"}</TableCell>
//                 <TableCell>{row.atmId}</TableCell>
//                 <TableCell>{row.atmName}</TableCell>
//                 {["cash100", "cash200", "cash500"].map((key) => (
//                   <TableCell key={key}>
//                     {editRowId === row.id ? (
//                       <TextField
//                         value={row[key]}
//                         onChange={(e) => handleInputChange(e, row.id, key)}
//                         variant="standard"
//                       />
//                     ) : (
//                       row[key]
//                     )}
//                   </TableCell>
//                 ))}
//                 <TableCell>{row.total}</TableCell>
//                 <TableBody
//                   sx={{
//                     display: "flex",
//                     justifyContent: "center",
//                     textAlign: "center",
//                     alignContent: "center",
//                     alignItems: "center",
//                     float: "left",
//                   }}
//                 >
//                   {row.rejected}
//                 </TableBody>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>
//     </div>
//   );
// }

// export default App;

import React, { useState } from "react";
import axios from "axios";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Paper,
  Typography,
  TableHead,
  Button,
  TextField,
} from "@mui/material";

function App() {
  const [file, setFile] = useState(null);
  const [rejectedSlipFile, setRejectedSlipFile] = useState(null);
  const [data, setData] = useState(null);
  const [rows, setRows] = useState([]);
  const [editRowId, setEditRowId] = useState(null);
  const [mainSlipFile, setMainSlipFile] = useState(null);
  const [mainData, setMainData] = useState(null);
  const processMainOCRResponse = (data) => {
    const endValue = (cassette) => parseInt(cassette?.end || 0);
    const getCashByDenom = (cassette) =>
      endValue(cassette) * parseInt(cassette?.denom || 0);
    let cash100 = 0,
      cash200 = 0,
      cash500 = 0;
    [data.cassette2, data.cassette3, data.cassette4].forEach((cassette) => {
      const denom = parseInt(cassette?.denom || 0);
      const amount = getCashByDenom(cassette);
      if (denom === 100) cash100 += amount;
      else if (denom === 200) cash200 += amount;
      else if (denom === 500) cash500 += amount;
    });
    return {
      data: {
        ...data,
        cassette2: {
          ...data.cassette2,
          amount: getCashByDenom(data.cassette2),
        },
        cassette3: {
          ...data.cassette3,
          amount: getCashByDenom(data.cassette3),
        },
        cassette4: {
          ...data.cassette4,
          amount: getCashByDenom(data.cassette4),
        },
        totalAmount: cash100 + cash200 + cash500,
      },
      cash100,
      cash200,
      cash500,
    };
  };


  const uploadHandler = async (file, endpoint, type) => {
    if (!file) return alert("Please choose a file first");
    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await axios.post(endpoint, formData);
      const data = res.data.fields;

      if (type === "main") {
        const parsed = processMainOCRResponse(data);
        setMainData(parsed.data);

        const newRow = {
          id: rows.length + 1,
          date: parsed.data.date || "N/A",
          atmId: parsed.data.atmId || "N/A",
          atmName: parsed.data.location || "N/A",
          cash100: parsed.cash100,
          cash200: parsed.cash200,
          cash500: parsed.cash500,
          total: parsed.data.totalAmount,
          rejected: 0,
        };

        setRows((prevRows) => [...prevRows, newRow]);
      } else {
        console.log("🧠 Rejected OCR data:", JSON.stringify(data, null, 2));

        const totalRejected =
          parseInt(data?.cassettes?.cassette2?.rejected || 0) +
          parseInt(data?.cassettes?.cassette3?.rejected || 0) +
          parseInt(data?.cassettes?.cassette4?.rejected || 0);

        setRejectedData(data);

        setRows((prevRows) => {
          const updated = [...prevRows];
          if (updated.length > 0) {
            updated[updated.length - 1].rejected = totalRejected;
          }
          return updated;
        });
      }
    } catch (error) {
      alert("Upload or OCR failed. Check the image clarity.");
      console.error("OCR error:", error);
    }
  };

  const [showForm, setShowForm] = useState(false);
  // const [file, setFile] = useState(null);
  const [rejectedData, setRejectedData] = useState({});

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await axios.post("http://localhost:5000/api/ocr/rejected", formData);
      // const res = await axios.post("http://192.168.0.108:5000/api/ocr", formData);

      const data = res.data.fields;

      // ✅ Use END only for calculation
      const endValue = (cassette) => parseInt(cassette?.end || 0);

      const cash100 = endValue(data.cassette2) * 100;
      const cash500 = endValue(data.cassette3) * 500;
      const cash200 = endValue(data.cassette4) * 200;
      const total = cash100 + cash200 + cash500;

      // Assign amount to each cassette
      data.cassette2.amount = cash100;
      data.cassette3.amount = cash500;
      data.cassette4.amount = cash200;
      data.totalAmount = total;

      setData(data); // Store for Typography display

      const newRow = {
        id: rows.length + 1,
        date: data.date || "N/A",
        atmId: data.atmId || "N/A",
        atmName: data.location || "N/A",
        cash100,
        cash200,
        cash500,
        total,
      };

      setRows((prevRows) => [...prevRows, newRow]);
    } catch (error) {
      console.error("Error uploading file:", error);
    }
  };

  const handleInputChange = (event, id, fieldName) => {
    const newValue = event.target.value;
    const updatedRows = rows.map((row) => {
      if (row.id === id) {
        const updatedRow = { ...row, [fieldName]: newValue };
        if (["cash100", "cash200", "cash500"].includes(fieldName)) {
          const total = ["cash100", "cash200", "cash500"].reduce(
            (sum, key) => sum + (parseInt(updatedRow[key]) || 0),
            0
          );
          updatedRow.total = total.toString();
        }
        return updatedRow;
      }
      return row;
    });
    setRows(updatedRows);
  };

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ display: "flex", gap: "5rem" }}>
        {/*  Slip Upload */}
        <div>
          <Typography variant="h4" gutterBottom>
            ATM Slip OCR & Indent Form
          </Typography>

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0])}
          />
          <Button
            variant="contained"
            color="primary"
            onClick={handleUpload}
            sx={{ m: 2 }}
          >
            Upload & Extract
          </Button>

          {data && (
            <Paper sx={{ p: 2, mb: 4 }}>
              <Typography variant="h6">OCR Data</Typography>
              <Typography>Date: {data.date}</Typography>
              <Typography>Time: {data.time}</Typography>
              <Typography>ATM ID: {data.atmId}</Typography>
              <Typography>Location: {data.location}</Typography>
              {[2, 3, 4].map((num) => {
                const cassette = data[`cassette${num}`];
                return (
                  <Typography key={num}>
                    Cassette {num}: Denom: {cassette?.denom}, BEG:{" "}
                    {cassette?.beg}, END: {cassette?.end}, Amount: ₹
                    {cassette?.amount}
                  </Typography>
                );
              })}
              <Typography variant="subtitle1">
                Grand Total: ₹{data.totalAmount}
              </Typography>
            </Paper>
          )}
        </div>

        {/* Rejected Slip Upload */}
        <div>
          <Typography variant="h4" gutterBottom>
            ATM Slip REJECTED Reader
          </Typography>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setRejectedSlipFile(e.target.files[0])}
          />
          <Button
            variant="contained"
            color="secondary"
            onClick={() =>
              uploadHandler(
                rejectedSlipFile,
                "http://192.168.0.108:5000/api/ocr/rejected",
                "rejected"
              )
            }
            sx={{ m: 2 }}
          >
            Upload & Extract Rejected Slip
          </Button>
         
            {/* ////////////main////////// */}
          {rejectedData?.cassettes &&
            Object.entries(rejectedData.cassettes).map(([cassette, values]) => {
              if (cassette === "cassette1") return null;

              return (
                <div key={cassette}>
                  <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                    {cassette.replace("cassette", "Cassette ")}
                  </Typography>
                  <Typography>Rejected: {values.rejected ?? 0}</Typography>
                  <Typography>Remaining: {values.remaining ?? 0}</Typography>
                  <Typography>Dispensed: {values.dispensed ?? 0}</Typography>
                  <Typography>Total: {values.total ?? 0}</Typography>
                </div>
              );
            })}
            {/* ////////////main////////////// */}
        </div>
      </div>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Date</TableCell>
              <TableCell>ATM ID</TableCell>
              <TableCell>ATM Name</TableCell>
              <TableCell>100</TableCell>
              <TableCell>200</TableCell>
              <TableCell>500</TableCell>
              <TableCell>Total</TableCell>
              <TableCell>Rejected</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((row) => (
              <TableRow key={row.id}>
                <TableCell>{row.date || "N/A"}</TableCell>
                <TableCell>{row.atmId}</TableCell>
                <TableCell>{row.atmName}</TableCell>
                {["cash100", "cash200", "cash500"].map((key) => (
                  <TableCell key={key}>
                    {editRowId === row.id ? (
                      <TextField
                        value={row[key]}
                        onChange={(e) => handleInputChange(e, row.id, key)}
                        variant="standard"
                      />
                    ) : (
                      row[key]
                    )}
                  </TableCell>
                ))}
                <TableCell>{row.total}</TableCell>
                <TableCell
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    textAlign: "center",
                    alignContent: "center",
                    alignItems: "center",
                    float: "left",
                  }}
                >
                  {row.rejected}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}

export default App;