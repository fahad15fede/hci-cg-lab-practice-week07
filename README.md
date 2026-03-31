# 🎯 Fitts’ Law Mouse Interaction Experiment

## 📌 Overview

This project implements an interactive experiment based on **Fitts’ Law**, which models the relationship between the time required to move to a target area and the distance and size of the target.

The goal is to analyze how **movement time (MT)** varies with **Index of Difficulty (ID)** using real user interaction data.

---

## 🧠 Fitts’ Law Model

The experiment follows the Shannon formulation of Fitts’ Law:

[
ID = \log_2\left(\frac{D}{W} + 1\right)
]

[
MT = a + b \cdot ID
]

Where:

* **D** = Distance to target
* **W** = Width of target
* **ID** = Index of Difficulty
* **MT** = Movement Time (ms)
* **a** = Intercept (reaction/start time)
* **b** = Slope (speed of movement)

---

## 📊 Experimental Results

After collecting and cleaning the data (removing outliers and warm-up trials), the following model was obtained:

* **Intercept (a)** = `456.3660476 ms`
* **Slope (b)** = `478.5740741 ms/bit`

### ✅ Final Equation

[
MT = 456.37 + 478.57 \cdot ID
]

---

## 📈 Interpretation

* **Positive slope (b)** confirms that movement time increases with difficulty.
* The value of **b ≈ 478 ms/bit** indicates moderate pointing speed.
* The intercept **a ≈ 456 ms** represents the initial reaction or system delay.

✔ The results validate **Fitts’ Law**, showing a clear linear relationship between MT and ID.

---

## 🧪 Experiment Setup

* Fixed target width: `155 px`
* Variable distances:

  * 510 px
  * 588 px
  * 709 px
* Multiple trials per condition
* Only successful hits were recorded (`hit = 1`)

---

## ⚙️ Implementation Details

### Index of Difficulty Calculation

```javascript
function calculateID(distance, width) {
    return Math.log2(distance / width + 1);
}
```

---

## 🧹 Data Cleaning

To ensure accuracy:

* Removed **first trial (warm-up effect)**
* Removed **extreme outliers**
* Ensured **consistent trials per condition**

---

## 📌 Conclusion

This experiment successfully demonstrates the validity of Fitts’ Law in human-computer interaction. The collected data shows a strong linear relationship between movement time and index of difficulty.

---

## 🚀 Future Improvements

* Increase number of trials per condition
* Introduce random target positions
* Measure error rate (miss clicks)
* Calculate **Throughput (TP)** for deeper analysis

---

## 👨‍💻 Author

Student Project – Human Computer Interaction / DLD Related Experiment
