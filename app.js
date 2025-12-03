const firebaseConfig = {
    apiKey: "AIzaSyCaM9l5aQN3dGLoUAUKL0397nXRd_Nwbsc",
    authDomain: "form-5e536.firebaseapp.com",
    databaseURL: "https://form-5e536-default-rtdb.firebaseio.com",
    projectId: "form-5e536",
    storageBucket: "form-5e536.appspot.com",
    messagingSenderId: "701558046912",
    appId: "1:701558046912:web:9bbd72c2b517fcd4116d25"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

function saveData() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("textarea").value;

    if (name && email) {
        db.collection("students")
            .add({
                name: name,
                email: email,
                message: message,
                timestamp: new Date()
            })
            .then(() => {
                alert("Data saved successfully!");
                document.getElementById("name").value = "";
                document.getElementById("email").value = "";
                document.getElementById("textarea").value = "";
            })
            .catch((error) => {
                console.error("Error writing document: ", error);
            });
    } else {
        alert("Please fill in all fields!");
    }
}
