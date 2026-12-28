importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyBqXK18oDI4i9S-YnAa6qeuc5YAZcVM-wQ",
  authDomain: "mcomputers.firebaseapp.com",
  databaseURL: "https://mcomputers-default-rtdb.firebaseio.com",
  projectId: "mcomputers",
  storageBucket: "mcomputers.firebasestorage.app",
  messagingSenderId: "732900157610",
  appId: "1:732900157610:web:f671760521e187d05ac8d3"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const { title, body, icon } = payload.notification || {};
  self.registration.showNotification(title || 'MANTOO COMPUTERS', {
    body: body || 'You have a new notice.',
    icon: icon || '/src/logo.jpg'
  });
});