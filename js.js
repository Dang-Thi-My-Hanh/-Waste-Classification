const uploadBox = document.querySelector(".upload-box");
const fileInput = document.getElementById("fileInput");
const previewImage = document.getElementById("previewImage");

["dragenter", "dragover", "dragleave", "drop"].forEach(eventName => {
    uploadBox.addEventListener(eventName, e => e.preventDefault());
});

["dragenter", "dragover"].forEach(eventName => {
    uploadBox.addEventListener(eventName, () => {
        uploadBox.style.border = "2px dashed #0a8c55";
    });
});

["dragleave", "drop"].forEach(eventName => {
    uploadBox.addEventListener(eventName, () => {
        uploadBox.style.border = "1px dashed #ccc";
    });
});

uploadBox.addEventListener("drop", (e) => {
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
        displayImage(file);
    }
});

document.querySelector(".btn-upload").addEventListener("click", () => {
    fileInput.click();
});

fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if (file) displayImage(file);
});

function displayImage(file) {
    const reader = new FileReader();
    reader.onload = () => {
        previewImage.src = reader.result;
        previewImage.style.display = "block";
    };
    reader.readAsDataURL(file);
}

const cameraPopup = document.getElementById("cameraPopup");
const cameraVideo = document.getElementById("cameraVideo");
const captureBtn = document.getElementById("captureBtn");
const closeCamera = document.getElementById("closeCamera");
const photoCanvas = document.getElementById("photoCanvas");

document.querySelector(".btn-photo").addEventListener("click", async () => {
    cameraPopup.style.display = "block";
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    cameraVideo.srcObject = stream;
});

captureBtn.addEventListener("click", () => {
    const context = photoCanvas.getContext("2d");
    photoCanvas.width = cameraVideo.videoWidth;
    photoCanvas.height = cameraVideo.videoHeight;

    context.drawImage(cameraVideo, 0, 0);

    previewImage.src = photoCanvas.toDataURL("image/png");
    previewImage.style.display = "block";

    stopCamera();
    cameraPopup.style.display = "none";
});

closeCamera.addEventListener("click", () => {
    stopCamera();
    cameraPopup.style.display = "none";
});

function stopCamera() {
    const stream = cameraVideo.srcObject;
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }
    cameraVideo.srcObject = null;
}
