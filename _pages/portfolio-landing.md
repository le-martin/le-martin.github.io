---
permalink: /portfolio/
title: "I build software for Wi-Fi experiments."
seo_title: "Portfolio"
description: "Martin Le builds software and testbeds for Wi-Fi experiments: multi-armed-bandit rate adaptation tested on real IEEE 802.11 hardware."
author_profile: true
---

My research uses multi-armed bandits to choose transmission rates in Wi-Fi networks. I write the Python software and build the testbeds to evaluate these algorithms on real IEEE 802.11 hardware.

I'm looking for a job in wireless systems or research software engineering, available from February 2027. [Message me on LinkedIn](https://linkedin.com/in/martinle92) or [download my CV (PDF)](/files/Martin_Le_CV.pdf).

## About me

I'm an Information Systems Engineering graduate and PhD candidate working on wireless systems and machine learning. From 2019 to 2025, I worked as a research associate at Technische Universität Braunschweig.

Much of my work involves experiment automation: configuring routers, monitoring measurements, and building reproducible data pipelines. I evaluate algorithms in shielded RF chambers and over the air.

## Research & engineering

### Wi-Fi rate adaptation

Thompson Sampling and its variants (RAGTS, CTS, UTS, and CUTS) for IEEE 802.11ac rate adaptation, benchmarked against Minstrel-HT.

### Experimental testbeds

Automation and monitoring for experiments in shielded RF chambers and over-the-air deployments.

### Research software

Python tools to configure and monitor Wi-Fi systems, run experiments unattended, and deploy research algorithms on commercial routers.

## Selected work

### WiFi-CUTS

*2026, IEEE Transactions on Communications, vol. 74. Journal paper.*

Rate adaptation with cascaded unimodal multi-armed bandits, evaluated in an IEEE 802.11ac testbed. This is the core algorithmic contribution of my PhD. [Read the paper](https://doi.org/10.1109/TCOMM.2025.3628731) or [try the interactive explainer](/wifi-speed/)

### Wireless Wanderlust

*2025, IEEE ISIT. Junior prize, team of three.*

Semi-supervised indoor positioning from Channel State Information, using an autoencoder paired with a fully connected position predictor.

### Open Resource Control API

*2024, ACM MobiCom. Conference paper, co-author.*

Contributed to an open-source resource control API for real IEEE 802.11 networks, presented at ACM MobiCom with Sankalp P. Pawar and collaborators. [Read the paper](https://doi.org/10.1145/3636534.3697314)

### Event Management System

*2012, TU Dresden. Full-lifecycle software project.*

A web application for managing party events, with user accounts, a database, and calendar integration. The project covered design, implementation, testing, and client acceptance.

### Line-Following Robot

*2010, RoboLab. 1st place, team of four.*

A Lego Mindstorms robot that follows solid, dashed, curved, and zigzag lines while avoiding obstacles.

## Side projects

Small tools I build in my own time, with Claude Code as a pair programmer. Each one is live on this site.

### How Wi-Fi learns the right speed

*Interactive explainer. HTML, CSS and JavaScript, no framework.*

A short introduction to WiFi-CUTS in everyday words, for researchers in other fields and friends who want to know what I do. Writing it is also practice in explaining and presenting my work. A small simulation in the browser lets you change the signal strength and compare how different strategies pick a speed. [Open the explainer](/wifi-speed/)

### <span lang="ko">독일어 공부</span> (Learn German)

*Web app for Korean speakers. Expo and React Native for Web.*

I built this for a Korean friend who is learning German. It is a German course with explanations in Korean. It covers levels A1 to B2 with vocabulary, articles, verb forms and fill-in-the-blank exercises. I build it as a React Native app and publish the web version here as a static single-page app. [Open the app](/learn-german/)

### Dresden Travel Guide

*Travel guide in six languages. JavaScript, Leaflet and OpenStreetMap.*

I made this for friends who visit me. It puts sights, food and cafés in Dresden on one map, in German, English, Korean, Vietnamese, Chinese and Japanese. A service worker caches the page so it still opens with a weak connection. [Open the guide](/dresden/)

### Day-trip planners

*Trip companions in three languages. JavaScript, Leaflet, Open-Meteo.*

I use these on my own day trips by train to guide me through the day. Each one has a timeline, walking maps, opening hours that show whether a place is open right now, countdowns to the next connection and a weather forecast. All content lives in one data file, so the same code works for every trip. [Leipzig](/ausflug-leipzig/), [Oberlausitz](/ausflug-oberlausitz/)

## Experience & education

### PhD Student / Research Associate

*Technische Universität Braunschweig, 2019 to 2025*

- Designed and built Python software for configuration, monitoring, and automation of Wi-Fi communication systems
- Took machine-learning algorithms from research prototype to deployment on experimental hardware
- Built reproducible software pipelines for large-scale experimentation and data analysis
- Established and maintained the group's experimental testbed for performance evaluation
- Supervised software engineering projects and mentored Master's students
- SupraCoNeX (BMFTR): about 15% higher average throughput than Minstrel-HT in shielded-box experiments, 18% or more over the air

### Student Assistant

*Technische Universität Braunschweig, 2019*

- Set up and optimized throughput for Wi-Fi networks using commercial off-the-shelf routers from various manufacturers

### Student Assistant

*Technische Universität Dresden, 2018 to 2019*

- Wrote Python and Bash scripts to control and monitor Wi-Fi router parameters
- Ran automated experiments and measurements on live Wi-Fi networks

### Student Assistant

*Fraunhofer Institute for Machine Tools and Forming Technology, 2016 to 2018*

- Designed and built a MATLAB-based GUI for monitoring and controlling simulations

### Internship

*Fraunhofer Institute for Machine Tools and Forming Technology, 2015 to 2016*

- Automated document generation in Word and Excel using VBA
- Built a Python GUI for monitoring and controlling simulations
- Wrote scripts for experimental data evaluation and visualization in Python and MATLAB

### Diploma, Information Systems Engineering

*Technische Universität Dresden, 2010 to 2019*

Thesis: *"Wi-Fi Interference Management: Periodic Remote Selection of Least Interfered Bands,"* a channel-selection algorithm built with linear programming and graph theory.

## Publications

1. M. Le, B. Peng, and E. A. Jorswieck, "WiFi-CUTS: Rate Adaptation with Cascaded Unimodal Multi-Armed Bandits in IEEE 802.11ac Testbed Experiments," IEEE Transactions on Communications, vol. 74, pp. 2176–2189, 2026. doi: [10.1109/TCOMM.2025.3628731](https://doi.org/10.1109/TCOMM.2025.3628731)
2. S. Rezvani, P.-H. Lin, M. Le, G. C. Alexandropoulos, S. Stanczak, and E. A. Jorswieck, "Physical-Layer Security with Benign and Malicious RISs," in *Reconfigurable Intelligent Surfaces for Wireless Communications*, Springer, 2026, pp. 493–530. doi: [10.1007/978-981-95-1814-2_17](https://doi.org/10.1007/978-981-95-1814-2_17)
3. M. Le et al., "Multi-Armed Bandits in IEEE 802.11ac: Efficient Algorithms and Testbed Experiments," IEEE Intl. Workshop Technical Committee on Communications Quality & Reliability (CQR), Seattle, WA, 2024, pp. 7–12. doi: [10.1109/CQR62340.2024.10705888](https://doi.org/10.1109/CQR62340.2024.10705888)
4. S. P. Pawar et al., "Open-source Resource Control API for real IEEE 802.11 Networks," Proc. 30th Annual Intl. Conf. on Mobile Computing and Networking (ACM MobiCom), New York, 2024, pp. 1866–1873. doi: [10.1145/3636534.3697314](https://doi.org/10.1145/3636534.3697314)
5. S. Rezvani, P.-H. Lin, M. Le, and E. A. Jorswieck, "Legitimate against Illegitimate IRSs on MISO Wiretap Channels," IEEE Sensor Array and Multichannel Signal Processing Workshop (SAM), 2022, pp. 445–449. doi: [10.1109/SAM53842.2022.9827890](https://doi.org/10.1109/SAM53842.2022.9827890)

## Tools & languages

- **Programming:** Python, Bash, Java, MATLAB
- **Data & ML:** PyTorch, scikit-learn, Polars / Pandas, NumPy
- **Tooling:** Git, Jupyter / Marimo, Matplotlib / Seaborn, REST APIs
- **Systems:** Linux, OpenWrt, macOS, Windows
- **Spoken:** German (native), English (fluent), Korean (limited working proficiency), Vietnamese (basic)

## Contact

I'm open to new roles. You can reach me on [LinkedIn](https://linkedin.com/in/martinle92) or [download my CV (PDF)](/files/Martin_Le_CV.pdf). My [PhD site](/phd/) has more detail about the research.
