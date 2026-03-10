let mapContainer = document.querySelector(".map-container");

fetch("states.json")
  .then((res) => res.json())
  .then((data) => CreateStateList(data.states));

function CreateStateList(states) {
  let list = document.getElementById("stateList");

  states.forEach((state) => {
    const li = document.createElement("li");
    li.className =
      "list-group-item d-flex justify-content-between align-items-center";

    li.innerHTML = `
        ${state.name}
        <span class="drag-pin" draggable="true" data-id="${state.id}" >
        <i class="bi bi-geo-alt"></i>
        </span>
      `;

    list.appendChild(li);
  });

  initDragPins();
}

function initDragPins() {
  const dragPins = document.querySelectorAll(".drag-pin");

  mapContainer.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  mapContainer.addEventListener("drop", onDropPin);

  dragPins.forEach((pin) => {
    let tooltip;

    pin.addEventListener("dragstart", (e) => {
      const stateId = pin.getAttribute("data-id");
      e.dataTransfer.setData("text/plain", stateId);
      e.dataTransfer.effectAllowed = "move";

      tooltip = document.createElement("div");
      tooltip.innerText = stateId;
      tooltip.style.position = "fixed";
      tooltip.style.top = `${e.clientY + 15}px`;
      tooltip.style.left = `${e.clientX + 15}px`;
      tooltip.style.padding = "3px 6px";
      tooltip.style.background = "blue";
      tooltip.style.color = "white";
      tooltip.style.borderRadius = "4px";
      tooltip.style.fontSize = "12px";
      tooltip.style.pointerEvents = "none";
      tooltip.style.zIndex = 9999;
      document.body.appendChild(tooltip);

      e.dataTransfer.setDragImage(pin, 10, 10);
    });

    pin.addEventListener("drag", (e) => {
      if (tooltip) {
        tooltip.style.top = `${e.clientY + 15}px`;
        tooltip.style.left = `${e.clientX + 15}px`;
      }
    });

    pin.addEventListener("dragend", () => {
      if (tooltip) {
        document.body.removeChild(tooltip);
        tooltip = null;
      }
    });
  });
}
function getNonRedColor() {
  let hue;

  do {
    hue = Math.floor(Math.random() * 360);
  } while (hue <= 20 || hue >= 340);

  return `hsl(${hue}, 70%, 50%)`;
}
function onDropPin(e) {
  e.preventDefault();

  const draggedStateId = e.dataTransfer.getData("text/plain");

  const targetPath = e.target.closest("path");

  if (!targetPath) {
    alert("Drop pin on a state on the map!");
    return;
  }

  const targetStateId = targetPath.id;
  const color = getNonRedColor();

  if (draggedStateId === targetStateId) {
    targetPath.style.fill = color;
    modifyStateFromList(draggedStateId, color);
    checkPinComplete();
  } else {
    alert("Wrong state ❌ Try again");
  }
}

function modifyStateFromList(stateId, color) {
  const pin = document.querySelector(`.drag-pin[data-id="${stateId}"]`);
  if (!pin) return;

  const li = pin.closest("li");
  li.style.background = color;
  li.style.color = "white";
  pin.draggable = false;
}

function checkPinComplete() {
  const remainingPins = document.querySelectorAll(
    ".drag-pin[draggable='true']",
  );

  if (remainingPins.length === 0) {
    setTimeout(() => {
      alert("🎉 Congratulations! You placed all states correctly!");
    }, 300);
  }
}

document.getElementById("IN-CH-GROUP").addEventListener("click", function () {
  alert("Chandigarh clicked");
});
document.getElementById("IN-LD-GROUP").addEventListener("click", function () {
  alert("LD clicked");
});

// toast
window.addEventListener("load", () => {
  const toastEl = document.getElementById("noteToast");
  const toast = new bootstrap.Toast(toastEl, {
    delay: 5000,
  });
  toast.show();
});
