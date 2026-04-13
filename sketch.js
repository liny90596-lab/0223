// 全域變數
let shapes = [];
let song;
let amplitude;
// 外部定義的二維陣列，做為多邊形頂點的基礎座標 (這裡使用一個六邊形作為範例)
let points = [
  [-2, -3.5], [2, -3.5], [4, 0], 
  [2, 3.5], [-2, 3.5], [-4, 0]
];

function preload() {
  // 在程式開始前預載入外部音樂資源
  song = loadSound('midnight-quirk-255361.mp3');
}

function setup() {
  // 建立符合視窗大小的畫布
  createCanvas(windowWidth, windowHeight);
  
  // 循環播放音樂 (注意：瀏覽器通常需要使用者互動後才能播放聲音)
  song.loop();
  
  // 初始化振幅物件
  amplitude = new p5.Amplitude();

  // 產生 10 個形狀物件
  for (let i = 0; i < 10; i++) {
    // 透過 map() 讀取全域陣列 points，產生變形後的頂點
    let shapePoints = points.map(p => {
      // 將每個頂點的 x 與 y 分別乘上 10 到 30 之間的隨機倍率
      return [p[0] * random(10, 30), p[1] * random(10, 30)];
    });

    let shape = {
      x: random(width),
      y: random(height),
      dx: random(-3, 3),
      dy: random(-3, 3),
      scale: random(1, 10),
      color: color(random(255), random(255), random(255)),
      points: shapePoints
    };
    shapes.push(shape);
  }
}

function draw() {
  background('#ffcdb2');
  strokeWeight(2);

  // 取得當前音量並計算縮放倍率
  let level = amplitude.getLevel();
  let sizeFactor = map(level, 0, 1, 0.5, 2);

  for (let shape of shapes) {
    // 位置更新
    shape.x += shape.dx;
    shape.y += shape.dy;

    // 邊緣反彈檢查
    if (shape.x < 0 || shape.x > width) shape.dx *= -1;
    if (shape.y < 0 || shape.y > height) shape.dy *= -1;

    // 設定外觀
    fill(shape.color);
    stroke(shape.color);

    // 座標轉換與繪製
    push();
    translate(shape.x, shape.y);
    scale(sizeFactor); // 依照音樂音量縮放圖形
    
    beginShape();
    for (let p of shape.points) {
      vertex(p[0], p[1]);
    }
    endShape(CLOSE);
    
    pop();
  }
}
