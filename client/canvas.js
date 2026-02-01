const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let drawing = false;
let stroke = null;

canvas.addEventListener("mousedown", (e) => {
  drawing = true;
  stroke = {
    color: color.value,
    width: width.value,
    points: [{ x: e.clientX, y: e.clientY }]
  };
});

canvas.addEventListener("mousemove", (e) => {
  if (!drawing) return;

  const point = { x: e.clientX, y: e.clientY };
  stroke.points.push(point);

  drawSegment(stroke);
  socket.emit("draw-progress", stroke);
});

canvas.addEventListener("mouseup", () => {
  if (!drawing) return;
  drawing = false;
  socket.emit("draw-end", stroke);
});

function drawSegment(stroke) {
  const pts = stroke.points;
  if (pts.length < 2) return;

  ctx.strokeStyle = stroke.color;
  ctx.lineWidth = stroke.width;
  ctx.beginPath();
  ctx.moveTo(pts[pts.length - 2].x, pts[pts.length - 2].y);
  ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
  ctx.stroke();
}

function redrawAll(strokes) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  strokes.forEach(s => {
    for (let i = 1; i < s.points.length; i++) {
      drawSegment({
        ...s,
        points: s.points.slice(i - 1, i + 1)
      });
    }
  });
}

socket.on("draw-progress", drawSegment);
socket.on("draw-end", drawSegment);
socket.on("state-sync", redrawAll);
