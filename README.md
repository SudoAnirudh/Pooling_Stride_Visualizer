# Pooling vs Strided Convolution Visualizer

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

An interactive educational tool mainly designed to visualize and compare **Pooling layers** (Max/Average) and **Strided Convolution** operations in Deep Learning. This application demonstrates how these operations reduce spatial dimensions and highlights their differences in computation and parameter requirements.

## 🚀 Features

- **Interactive Configuration**: Adjust key parameters in real-time:
  - Input Matrix Size
  - Kernel (Filter) Size
  - Stride Length
  - Padding
  - Pooling Type (Max vs Average)
- **Dual Visualization**: View Pooling and Strided Convolution operations side-by-side to understand their similarities and differences.
- **Step-by-Step Animation**: Watch the sliding window traverse the input matrix with adjustable playback speed.
- **Detailed Metrics**: 
  - Real-time calculation of output values.
  - Parameter count tracking (0 for Pooling vs $K^2$ for Convolution).
  - precise output dimension calculations.
- **Dynamic Grid visualization**: Visual feedback with highlighting active windows and corresponding output cells.

## 🛠️ Installation & Setup

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

1. **Clone the repository**
   ```bash
   git clone https://github.com/SudoAnirudh/Pooling_Stride_Visualizer.git
   cd Pooling_Stride_Visualizer
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Run the Development Server**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   Visit the URL shown in your terminal (usually `http://localhost:5173/`).

## 📖 Usage Guide

1. **Set Parameters**: Use the control panel on the left/top to set your desired matrix dimensions and kernel properties.
2. **Generate New Input**: Click "Randomize Input" to create a fresh random matrix.
3. **Play Animation**: Hit the "Play" button to watch the kernel slide across the input. You can pause or adjust the speed at any time.
4. **Analyze**: 
   - Observe how **Pooling** selects the max/avg value from the window.
   - Observe how **Convolution** performs a weighted sum using the kernel weights.
   - Note the difference in the resulting Feature Map sizes based on Stride and Padding.

## 🧠 Concepts

### Pooling
Pooling is a down-sampling operation that reduces the dimensionality of the feature map. It introduces no learnable parameters.
- **Max Pooling**: Selects the maximum value in the window.
- **Average Pooling**: Calculates the average of values in the window.

### Strided Convolution
A convolution operation where the kernel moves by more than 1 pixel at a time (Strided). This also reduces dimensionality but involves learnable weights (parameters). It can learn spatial patterns while down-sampling.

## 🤝 Contributing

Contributions are welcome! Feel free to submit a Pull Request.

---
*Built with ❤️ for Deep Learning students and enthusiasts.*
