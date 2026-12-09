

# DC Motor Performance Simulator

## EEE 3003 - Electromechanical Energy Conversion
Mugla Sitki Kocman University
Department of Electrical and Electronics Engineering


## Live Demo

Try the interactive DC Motor Performance Simulator directly in your browser:

[Launch DC Motor Performance Simulator](https://akkasyahya-create.github.io/DC-Motor-Performance-Simulator/)

No installation required.


## Project Description

The DC Motor Performance Simulator is a web-based
interactive educational tool designed to analyze the
steady-state performance of a constant-flux DC motor.

Users can modify motor parameters and observe their
effects on motor speed, current, power, losses,
and efficiency.

## Input Parameters

- Armature Voltage (V)
- Armature Resistance (Ohm)
- Motor Constant (K)
- Load Torque (Nm)

## Simulation Outputs

- Armature Current (A)
- Back EMF (V)
- Angular Speed (rad/s)
- Motor Speed (RPM)
- Electrical Input Power (W)
- Mechanical Output Power (W)
- Copper Loss (W)
- Efficiency (%)

## Performance Characteristics

The simulator generates four interactive graphs:

- Speed vs. Torque
- Current vs. Torque
- Output Power vs. Torque
- Efficiency vs. Torque

## Mathematical Model

The simulation is based on the following equations:

- Ia = TL / K
- Eb = Va - Ia * Ra
- omega = Eb / K
- n = 60 * omega / (2 * pi)
- Pin = Va * Ia
- Pout = TL * omega
- Pcu = Ia^2 * Ra
- Efficiency = (Pout / Pin) * 100
- Stall Torque = K * Va / Ra

## Simulation Validation

Six operating scenarios were tested:

1. Low-load condition
2. Maximum output power condition
3. High-load condition
4. Ideal no-load condition
5. Stall condition
6. Overload condition

The numerical results were compared with theoretical
calculations.

## Model Assumptions and Limitations

- Constant magnetic flux
- Steady-state operation
- Mechanical and iron losses are neglected
- Magnetic saturation is neglected
- Efficiency is undefined at ideal no-load operation
- Results represent mathematical simulations rather
  than physical motor measurements

## Technologies Used

- HTML5
- CSS3
- JavaScript
- HTML Canvas

## How to Run

1. Download the project files.
2. Open index.html in a web browser.
3. Enter the motor parameters.
4. Click Run Simulation.
5. Observe the results and performance graphs.

No external libraries are required.

## Academic Purpose

This project was developed as a design experiment for the EEE 3003 Electromechanical Energy Conversion course at Mugla Sitki Kocman University during the 2026-2027 Fall Semester.

The main objective of this project is to improve the understanding of DC motor operating principles and electromechanical energy conversion through an interactive simulation environment.

The simulator allows students to:

- Understand the conversion of electrical energy into mechanical energy.
- Investigate the relationship between motor speed and load torque.
- Analyze the effects of armature voltage and resistance on motor performance.
- Examine armature current, back EMF, power losses, and efficiency.
- Identify the maximum output power and stall conditions.
- Compare simulation results with theoretical calculations.
- Visualize DC motor performance characteristics through graphical representations.

This project provides an educational environment that connects theoretical engineering knowledge with numerical simulation without requiring physical laboratory equipment.
