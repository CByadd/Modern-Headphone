function dom(){
  const canvas = document.querySelector("#home>canvas");
  const context = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize", function () {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  render();
})

function files(index) {
  var data = `
 
  /img/m/0002.png
  /img/m/0003.png
  /img/m/0004.png
  /img/m/0005.png
  /img/m/0006.png
  /img/m/0007.png
  /img/m/0008.png
  /img/m/0009.png
  /img/m/0010.png
  /img/m/0011.png
  /img/m/0012.png
  /img/m/0013.png
  /img/m/0014.png
  /img/m/0015.png
  /img/m/0016.png
  /img/m/0017.png
  /img/m/0018.png
  /img/m/0019.png
  /img/m/0020.png
  /img/m/0021.png
  /img/m/0022.png
  /img/m/0023.png
  /img/m/0024.png
  /img/m/0025.png
  /img/m/0026.png
  /img/m/0027.png
  /img/m/0028.png
  /img/m/0029.png
  /img/m/0030.png
  /img/m/0031.png
  /img/m/0032.png
  /img/m/0033.png
  /img/m/0034.png
  /img/m/0035.png
  /img/m/0036.png
  /img/m/0037.png
  /img/m/0038.png
  /img/m/0039.png
  /img/m/0040.png
  /img/m/0041.png
  /img/m/0042.png
  /img/m/0043.png
  /img/m/0044.png
  /img/m/0045.png
  /img/m/0046.png
  /img/m/0047.png
  /img/m/0048.png
  /img/m/0049.png
  /img/m/0050.png
  /img/m/0051.png
  /img/m/0052.png
  /img/m/0053.png
  /img/m/0054.png
  /img/m/0055.png
  /img/m/0056.png
  /img/m/0057.png
  /img/m/0058.png
  /img/m/0059.png
  /img/m/0060.png
  /img/m/0061.png
  /img/m/0062.png
  /img/m/0063.png
  /img/m/0064.png
  /img/m/0065.png
  /img/m/0066.png
  /img/m/0067.png
  /img/m/0068.png
  /img/m/0069.png
  /img/m/0070.png
  /img/m/0071.png
  /img/m/0072.png
  /img/m/0073.png
  /img/m/0074.png
  /img/m/0075.png
  /img/m/0076.png
  /img/m/0077.png
  /img/m/0078.png
  /img/m/0079.png
  /img/m/0080.png
  /img/m/0081.png
  /img/m/0082.png
  /img/m/0083.png
  /img/m/0084.png
  /img/m/0085.png
  /img/m/0086.png
  /img/m/0087.png
  /img/m/0088.png
  /img/m/0089.png
  /img/m/0090.png
  /img/m/0091.png
  /img/m/0092.png
  /img/m/0093.png
  /img/m/0094.png
  /img/m/0095.png
  /img/m/0096.png
  /img/m/0097.png
  /img/m/0098.png
  /img/m/0099.png
  /img/m/0100.png
  /img/m/0101.png
  /img/m/0102.png
  /img/m/0103.png
  /img/m/0104.png
  /img/m/0105.png
  /img/m/0106.png
  /img/m/0107.png
  /img/m/0108.png
  /img/m/0109.png
  /img/m/0110.png
  /img/m/0111.png
  /img/m/0112.png
  /img/m/0113.png
  /img/m/0114.png
  /img/m/0115.png
  /img/m/0116.png
  /img/m/0117.png
  /img/m/0118.png
  /img/m/0119.png
  /img/m/0120.png
  /img/m/0121.png
  /img/m/0122.png
  /img/m/0123.png
  /img/m/0124.png
  /img/m/0125.png
  /img/m/0126.png
  /img/m/0127.png
  /img/m/0128.png
  /img/m/0129.png
  /img/m/0130.png
  /img/m/0131.png
  /img/m/0132.png
  /img/m/0133.png
  /img/m/0134.png
  /img/m/0135.png
  /img/m/0136.png
  /img/m/0137.png
  /img/m/0138.png
  /img/m/0139.png
  /img/m/0140.png
  /img/m/0141.png
  /img/m/0142.png
  /img/m/0143.png
  /img/m/0144.png
  /img/m/0145.png
  /img/m/0146.png
  /img/m/0147.png
  /img/m/0148.png
  /img/m/0149.png
  /img/m/0150.png
  /img/m/0151.png
  /img/m/0152.png
  /img/m/0153.png
  /img/m/0154.png
  /img/m/0155.png
  /img/m/0156.png
  /img/m/0157.png
  /img/m/0158.png
  /img/m/0159.png
  /img/m/0160.png
  /img/m/0161.png
  /img/m/0162.png
  /img/m/0163.png
  /img/m/0164.png
  /img/m/0165.png
  /img/m/0166.png
  /img/m/0167.png
  /img/m/0168.png
  /img/m/0169.png
  /img/m/0170.png
  /img/m/0171.png
  /img/m/0172.png
  /img/m/0173.png
  /img/m/0174.png
  /img/m/0175.png
  /img/m/0176.png
  /img/m/0177.png
  /img/m/0178.png
  /img/m/0179.png
  /img/m/0180.png
  /img/m/0181.png
  /img/m/0182.png
  /img/m/0183.png
  /img/m/0184.png
  /img/m/0185.png
  /img/m/0186.png
  /img/m/0187.png
  /img/m/0188.png
  /img/m/0189.png
  /img/m/0190.png
  /img/m/0191.png
  /img/m/0192.png
  /img/m/0193.png
  /img/m/0194.png
  /img/m/0195.png
  /img/m/0196.png
  /img/m/0197.png
  /img/m/0198.png
  /img/m/0199.png
  /img/m/0200.png
  /img/m/0201.png
  /img/m/0202.png
  /img/m/0203.png
  /img/m/0204.png
  /img/m/0205.png
  /img/m/0206.png
  /img/m/0207.png
  /img/m/0208.png
  /img/m/0209.png
  /img/m/0210.png
  /img/m/0211.png
  /img/m/0212.png
  /img/m/0213.png
  /img/m/0214.png
  /img/m/0215.png
  /img/m/0216.png
  /img/m/0217.png
  /img/m/0218.png
  /img/m/0219.png
  /img/m/0220.png
  /img/m/0221.png
  /img/m/0222.png
  /img/m/0223.png
  /img/m/0224.png
  /img/m/0225.png
  /img/m/0226.png
  /img/m/0227.png
  /img/m/0228.png
  /img/m/0229.png
  /img/m/0230.png
  /img/m/0231.png
  /img/m/0232.png
  /img/m/0233.png
  /img/m/0234.png
  /img/m/0235.png
  /img/m/0236.png
  /img/m/0237.png
  /img/m/0238.png
  /img/m/0239.png
  /img/m/0240.png
  /img/m/0241.png
  /img/m/0242.png
  /img/m/0243.png
  /img/m/0244.png
  /img/m/0245.png
  /img/m/0246.png
  /img/m/0247.png
  /img/m/0248.png
  /img/m/0249.png
  /img/m/0250.png
  /img/m/0251.png
  /img/m/0252.png
  /img/m/0253.png
  /img/m/0254.png
  /img/m/0255.png
  /img/m/0256.png
  /img/m/0257.png
  /img/m/0258.png
  /img/m/0259.png
  /img/m/0260.png
  /img/m/0261.png
  /img/m/0262.png
  /img/m/0263.png
  /img/m/0264.png
  /img/m/0265.png
  /img/m/0266.png
  /img/m/0267.png
  /img/m/0268.png
  /img/m/0269.png
  /img/m/0270.png
  /img/m/0271.png
  /img/m/0272.png
  /img/m/0273.png
  /img/m/0274.png
  /img/m/0275.png
  /img/m/0276.png
  /img/m/0277.png
  /img/m/0278.png
  /img/m/0279.png
  /img/m/0280.png
  /img/m/0281.png
  /img/m/0282.png
  /img/m/0283.png
  /img/m/0284.png
  /img/m/0285.png
  /img/m/0286.png
  /img/m/0287.png
  /img/m/0288.png
  /img/m/0289.png
  /img/m/0290.png
  
  
  `
  
  return data.split("\n")[index];
}

const frameCount = 289;

const images = [];
const imageSeq = {
  frame: 0
};

for (let i = 0; i < frameCount; i++) {
  const img = new Image();
  img.src = files(i);
  images.push(img);
}

gsap.to(imageSeq, {
  frame: frameCount - 1,
  snap: "frame",
  ease: "none",
  scrollTrigger: {
      scrub:0.5,
      pin:true,
      trigger:"#home",
  },
  onUpdate: render
});

images[0].onload = render;

function render() {
  scaleImage(images[imageSeq.frame], context)
}

function scaleImage(img, ctx) {
  var canvas = ctx.canvas;
  var hRatio = canvas.width / img.width;
  var vRatio = canvas.height / img.height;
  var ratio = Math.max(hRatio, vRatio);
  var centerShift_x = (canvas.width - img.width * ratio) / 2;
  var centerShift_y = (canvas.height - img.height * ratio) / 2;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, img.width, img.height,
  centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
}

gsap.to("#home canvas",{
  scale:.9,
  scrollTrigger:{
      scrub:1.1,
      trigger:"#home",
      start:"bottom 100%",
      // markers:true,
  },
})
ScrollTrigger.create({
  trigger:"#home",
  pin:true,
  start:"bottom 100%",
})

}

dom()