document.addEventListener("DOMContentLoaded", function () 
      {
        const rpiCircle = document.querySelector(".rpi-score");
        const rpiCircleElement = document.querySelector(".rpi-score-circle");
        const rpiDelta = document.querySelector(".rpi-delta"); 
        const rpiDeltaContainer = document.querySelector(".rpi-delta-container");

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
            rpiDelta.textContent = "+" + rpiScore.toFixed(2) + " RPI Score";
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