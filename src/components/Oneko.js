import { useEffect } from 'react';
import onekoSprite from '../assets/oneko.gif';

const Oneko = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nekoEl = document.createElement("div");
    nekoEl.id = "oneko-pet";
    const emojiEl = document.createElement("div");
    
    let nekoPosX = 100, nekoPosY = 100, mousePosX = 100, mousePosY = 100;
    let frameCount = 0, idleTime = 0, idleAnimation = null, isSleeping = true;
    let lastTime = 0;

    const spriteSets = {
      idle: [[-3, -3]], alert: [[-7, -3]], scratchSelf: [[-5, 0], [-6, 0], [-7, 0]],
      sleeping: [[-2, 0], [-2, -1]], N: [[-1, -2], [-1, -3]], NE: [[0, -2], [0, -3]],
      E: [[-3, 0], [-3, -1]], SE: [[-5, -1], [-5, -2]], S: [[-6, -3], [-7, -2]],
      SW: [[-5, -3], [-6, -1]], W: [[-4, -2], [-4, -3]], NW: [[-1, 0], [-1, -1]]
    };

    const showEmoji = (emoji) => {
      emojiEl.innerText = emoji;
      emojiEl.style.display = "block";
      emojiEl.style.left = `${nekoPosX}px`;
      emojiEl.style.top = `${nekoPosY - 30}px`;
      emojiEl.style.opacity = "1";
      setTimeout(() => { emojiEl.style.opacity = "0"; }, 600);
      setTimeout(() => { emojiEl.style.display = "none"; }, 1100);
    };

    const setSprite = (name, frame) => {
      const set = spriteSets[name] || spriteSets.idle;
      const sprite = set[Math.floor(frame) % set.length];
      nekoEl.style.backgroundPosition = `${sprite[0] * 32}px ${sprite[1] * 32}px`;
    };

    const frame = () => {
      if (isSleeping) {
        setSprite("sleeping", frameCount += 0.1);
        return;
      }

      let targetX = mousePosX;
      let targetY = mousePosY;

      const wolf = document.getElementById("wolf-pet");
      if (wolf) {
        const wRect = wolf.getBoundingClientRect();
        const distToWolf = Math.sqrt((nekoPosX - (wRect.left + 32))**2 + (nekoPosY - (wRect.top + 32))**2);
        if (distToWolf < 70) targetX += (nekoPosX > (wRect.left + 32) ? 50 : -50);
      }

      const diffX = nekoPosX - targetX;
      const diffY = nekoPosY - targetY;
      const distance = Math.sqrt(diffX ** 2 + diffY ** 2);

      // 100px mesafe kontrolü (Tıklanabilmesi için)
      if (distance < 100) {
        idleTime++;
        if (idleTime > 20 && Math.random() < 0.005) idleAnimation = "scratchSelf";
        setSprite(idleAnimation || "idle", frameCount += 0.1);
        return;
      }

      idleAnimation = null; idleTime = 0;
      frameCount += 0.2;
      let dir = (diffY/distance > 0.4 ? "N" : "") + (diffY/distance < -0.4 ? "S" : "") + (diffX/distance > 0.4 ? "W" : "") + (diffX/distance < -0.4 ? "E" : "");
      setSprite(dir || "idle", frameCount);

      nekoPosX -= (diffX / distance) * 8;
      nekoPosY -= (diffY / distance) * 8;
      nekoEl.style.left = `${nekoPosX - 16}px`;
      nekoEl.style.top = `${nekoPosY - 16}px`;
    };

    nekoEl.style.cssText = `width: 32px; height: 32px; position: fixed; z-index: 99999; background-image: url(${onekoSprite}); image-rendering: pixelated; cursor: pointer;`;
    emojiEl.style.cssText = `position: fixed; font-size: 20px; z-index: 100000; display: none; transition: all 0.5s; pointer-events: none;`;
    document.body.appendChild(nekoEl);
    document.body.appendChild(emojiEl);

    let clickTimer = null;
    nekoEl.onclick = () => {
      isSleeping = false;
      if (!clickTimer) {
        clickTimer = setTimeout(() => { showEmoji("❤️"); clickTimer = null; }, 250);
      }
    };
    nekoEl.ondblclick = () => {
      clearTimeout(clickTimer);
      clickTimer = null;
      showEmoji("🐟");
    };

    window.addEventListener("mousemove", (e) => { mousePosX = e.clientX; mousePosY = e.clientY; });
    const loop = (t) => { if (t - lastTime > 30) { frame(); lastTime = t; } requestAnimationFrame(loop); };
    const animId = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(animId); nekoEl.remove(); emojiEl.remove(); };
  }, []);
  return null;
};
export default Oneko;