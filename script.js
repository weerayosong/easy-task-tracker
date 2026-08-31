// สเต็ป 1: ดึง Element จาก HTML มาไว้ในตัวแปรของ JS (DOM Selection)
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// สเต็ป 2: สั่งให้ปุ่ม "เพิ่มงาน" ทำงานเมื่อถูกคลิก (Event Listener)
addTaskBtn.addEventListener("click", function () {
    // ดึงข้อความที่เด็กๆ พิมพ์ในช่อง input มาเก็บไว้
    const taskText = taskInput.value;

    // เช็คว่าถ้าช่องว่างเปล่า ให้แจ้งเตือนและหยุดการทำงาน
    if (taskText === "") {
        alert("กรุณาพิมพ์สิ่งที่ต้องทำด้วยนะ!");
        return;
    }

    // สเต็ป 3: สร้างแท็ก <li> ขึ้นมาใหม่ (DOM Creation)
    const li = document.createElement("li");
    li.textContent = taskText;

    // สเต็ป 4: สร้างปุ่ม "ลบ" เอาไว้ลบงานที่ทำเสร็จแล้ว
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "ลบ";
    deleteBtn.classList.add("delete-btn"); // ใส่ class เพื่อให้ CSS ตกแต่งสีแดง

    // เมื่อกดปุ่มลบ ให้ลบแท็ก <li> นั้นทิ้งไป (DOM Deletion)
    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    // สเต็ป 5: ประกอบร่าง! เอาปุ่มลบไปใส่ใน <li> และเอา <li> ไปใส่ใน <ul>
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    // สุดท้าย ล้างข้อความในช่องกรอกข้อมูลให้ว่างเปล่า พร้อมพิมพ์งานต่อไป
    taskInput.value = "";
});
