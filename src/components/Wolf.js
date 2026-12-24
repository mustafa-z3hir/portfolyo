import { useEffect } from 'react';
import wolfSprite from '../assets/Wolf.png';

const Wolf = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const wolfEl = document.createElement("div");
    wolfEl.id = "wolf-pet";
    const emojiEl = document.createElement("div");
    
    let wolfPosX = 200, wolfPosY = 200, mousePosX = 200, mousePosY = 200;
    let frameCount = 0, idleTimer = 0, currentAction = "idle", isFacingWest = false;
    let lastTime = 0;

    const spriteSets = {
      idle: { f: [[0, 0], [1, 0]], l: 2 },
      bark: { f: [[0, 2], [1, 2], [2, 2], [3, 2]], l: 4 },
      run:  { f: [[0, 1], [1, 1], [2, 1], [3, 1]], l: 4 }
    };

    const showEmoji = (emoji) => {
      emojiEl.innerText = emoji;
      emojiEl.style.display = "block";
      emojiEl.style.left = `${wolfPosX}px`;
      emojiEl.style.top = `${wolfPosY - 40}px`;
      emojiEl.style.opacity = "1";
      setTimeout(() => { emojiEl.style.opacity = "0"; }, 700);
      setTimeout(() => { emojiEl.style.display = "none"; }, 1200);
    };

    const setSprite = (name, frame) => {
      const action = spriteSets[name] || spriteSets.idle;
      const sprite = action.f[Math.floor(frame) % action.l];
      wolfEl.style.transform = isFacingWest ? "scaleX(-1)" : "scaleX(1)";
      wolfEl.style.backgroundPosition = `${-sprite[0] * 64}px ${-sprite[1] * 64}px`;
    };

    const frame = () => {
      const diffX = mousePosX - wolfPosX;
      const diffY = mousePosY - wolfPosY;
      const distance = Math.sqrt(diffX ** 2 + diffY ** 2);

      const neko = document.getElementById("oneko-pet");
      let currentStopDist = 60; 

      if (neko) {
        const nRect = neko.getBoundingClientRect();
        // Kedinin merkezine olan uzaklığı hesapla (32x32 kedi için +16 ekliyoruz)
        const distToNeko = Math.sqrt((wolfPosX - (nRect.left + 16))**2 + (wolfPosY - (nRect.top + 16))**2);
        if (distToNeko < 80) currentStopDist = 120; 
      }

      // İmleç çok yakınsa (100px) veya kediye çok yakınsa dur
      if (distance < 100 || distance < currentStopDist) {
        idleTimer++;
        if (idleTimer > 80) { 
            currentAction = Math.random() > 0.5 ? "bark" : "idle"; 
            idleTimer = 0; 
        }
        setSprite(currentAction, frameCount += 0.1);
        return;
      }

      // Hareket
      isFacingWest = diffX < 0;
      setSprite("run", frameCount += 0.2);
      wolfPosX += (diffX / distance) * 9;
      wolfPosY += (diffY / distance) * 9;
      wolfEl.style.left = `${wolfPosX - 32}px`;
      wolfEl.style.top = `${wolfPosY - 32}px`;
    };

    wolfEl.style.cssText = `width: 64px; height: 64px; position: fixed; z-index: 99998; background-image: url(${wolfSprite}); background-size: 512px 256px; image-rendering: pixelated; cursor: pointer;`;
    emojiEl.style.cssText = `position: fixed; font-size: 24px; z-index: 100000; display: none; transition: all 0.4s; pointer-events: none;`;
    
    document.body.appendChild(wolfEl);
    document.body.appendChild(emojiEl);

    let clickTimer = null;
    wolfEl.onclick = () => {
      if (!clickTimer) {
        clickTimer = setTimeout(() => { showEmoji("❤️"); clickTimer = null; }, 250);
      }
    };
    wolfEl.ondblclick = () => {
      clearTimeout(clickTimer);
      clickTimer = null;
      showEmoji("🦴");
    };

    window.addEventListener("mousemove", (e) => { mousePosX = e.clientX; mousePosY = e.clientY; });
    const loop = (t) => { if (t - lastTime > 30) { frame(); lastTime = t; } requestAnimationFrame(loop); };
    const animId = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(animId); wolfEl.remove(); emojiEl.remove(); };
  }, []);

  return null;
};

export default Wolf;