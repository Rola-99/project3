function openLogin() {
  document.getElementById("loginModal").style.display = "flex";
}

function closeLogin() {
  document.getElementById("loginModal").style.display = "none";
}

const alertTrigger = document.getElementById('liveAlertBtn');

if (alertTrigger) {
  alertTrigger.addEventListener('click', () => {
    const confirmed = confirm("Your Umrah request has been received. May your journey be blessed");
    if (confirmed) {
      // هنا ضعي الإجراء الذي تريدين تنفيذه بعد التأكيد
      console.log("تم التأكيد!");
    } else {
      console.log("تم الإلغاء!");
    }
  });
}

//////////////////////////////////////////////////////////////

