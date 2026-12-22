document.addEventListener("DOMContentLoaded", function () 
    {
      const rpiCircle = document.querySelector(".rpi-score");
      const rpiCircleElement = document.querySelector(".rpi-score-circle");
      const rpiDelta = document.querySelector(".rpi-delta");
      const rpiDeltaContainer = document.querySelector(".rpi-delta-container");
      const gaugeSvg = document.querySelector(".rpi-gauge-ticks");

      (function createGaugeTicks() {
        if (!gaugeSvg) return;
        const cx = 100, cy = 100, outerR = 99, numTicks = 60;
        for (let i = 0; i < numTicks; i++) {
          const isMajor = i % 5 === 0;
          const tickLen = isMajor ? 9 : 4;
          const innerR = outerR - tickLen;
          const rad = ((i * 360 / numTicks) - 90) * Math.PI / 180;
          const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
          line.setAttribute("x1", (cx + outerR * Math.cos(rad)).toFixed(2));
          line.setAttribute("y1", (cy + outerR * Math.sin(rad)).toFixed(2));
          line.setAttribute("x2", (cx + innerR * Math.cos(rad)).toFixed(2));
          line.setAttribute("y2", (cy + innerR * Math.sin(rad)).toFixed(2));
          line.setAttribute("stroke", isMajor ? "rgba(233,234,236,0.14)" : "rgba(233,234,236,0.08)");
          line.setAttribute("stroke-width", isMajor ? "2" : "1");
          line.setAttribute("stroke-linecap", "round");
          gaugeSvg.appendChild(line);
        }
      })();

      const MAX_RPI = 100;
      const MAX_BUCKET_VALUE = 8;

      const rangeInputs = document.querySelectorAll(".rpi-range-input");
      const TOTAL_BUCKETS = rangeInputs.length;

      rangeInputs.forEach(rangeInput => {
        const wrapper = rangeInput.closest(".rpi-slider-wrapper");
        if (wrapper) 
        {
          const numberInput = wrapper.querySelector(".rpi-number-input");
          
          rangeInput.addEventListener("input", function() {
            if (numberInput) 
            {
              numberInput.value = parseFloat(this.value).toFixed(2);
            }
            calculateRPI();
          });
        }
      });

      function calculateRPI() {
        let totalPenalty = 0;

        rangeInputs.forEach(input => 
        {
          totalPenalty += parseFloat(input.value) || 0;
        });

        const maxPossiblePenalty = TOTAL_BUCKETS * MAX_BUCKET_VALUE;
        let penaltyPercent = (totalPenalty / maxPossiblePenalty) * 100;

        let rpiScore = MAX_RPI - penaltyPercent;
        rpiScore = Math.max(0, Math.min(100, rpiScore));

        updateUI(rpiScore);
      }

      function updateUI(rpiScore) {
        if (rpiCircle) {
          rpiCircle.textContent = rpiScore.toFixed(2) + "%";
        }
        if (rpiDelta) {
          rpiDelta.textContent = "+" + rpiScore.toFixed(2) + " RI² Score";
        }
        
        if (rpiCircleElement)
        {
          rpiCircleElement.classList.remove("rpi-score-green", "rpi-score-orange", "rpi-score-red");

          if (rpiScore >= 96.99)
          {
            rpiCircleElement.classList.add("rpi-score-green");
          } else if (rpiScore > 93.00 && rpiScore < 96.99)
          {
            rpiCircleElement.classList.add("rpi-score-orange");
          } else
          {
            rpiCircleElement.classList.add("rpi-score-red");
          }
        }

        if (rpiDeltaContainer) 
        {
          rpiDeltaContainer.classList.remove("rpi-delta-green", "rpi-delta-orange", "rpi-delta-red");

          if (rpiScore >= 96.99) 
          {
            rpiDeltaContainer.classList.add("rpi-delta-green");
          } else if 
          (rpiScore > 93.00 && rpiScore < 96.99) 
          {
            rpiDeltaContainer.classList.add("rpi-delta-orange");
          } else 
          {
            rpiDeltaContainer.classList.add("rpi-delta-red");
          }
        }
      }
      calculateRPI();
    });