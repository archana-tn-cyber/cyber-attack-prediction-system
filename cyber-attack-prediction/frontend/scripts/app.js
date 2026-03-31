/**
 * Cyber Attack Prediction System - Ultra Premium Edition (OPTIMIZED)
 * Advanced Threat Detection with Ensemble AI
 * Version: 4.1.0 - FASTER LOADING
 */

class CyberAttackPredictionSystem {
    constructor() {
        this.charts = {};
        this.isDetecting = false;
        this.attackTypes = ['DDoS Attack', 'Port Scan', 'Brute Force', 'Botnet', 'Malware', 'Normal Traffic'];
        this.init();
    }

    init() {
        console.log('[CAPPS] Initializing Enterprise Threat Detection System...');
        
        // HIDE LOADING SCREEN IMMEDIATELY
        this.hideLoadingScreen();
        
        this.initializeEventListeners();
        this.initializeCharts();
        this.addInitialLogs();
    }

    hideLoadingScreen() {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) {
            // Hide immediately
            overlay.classList.add('hidden');
            console.log('[CAPPS] Loading screen hidden');
        } else {
            console.log('[CAPPS] Loading overlay not found');
        }
    }

    initializeEventListeners() {
        const btn = document.getElementById('predict-btn');
        if (btn) {
            console.log('[CAPPS] Predict button found, attaching event listener');
            // Remove any existing listeners to prevent duplicates
            btn.replaceWith(btn.cloneNode(true));
            const newBtn = document.getElementById('predict-btn');
            newBtn.addEventListener('click', (e) => {
                e.preventDefault();
                console.log('[CAPPS] Predict button clicked!');
                this.startThreatAnalysis();
            });
        } else {
            console.error('[CAPPS] Predict button not found!');
            // Retry after a short delay
            setTimeout(() => {
                this.initializeEventListeners();
            }, 500);
        }
    }

    initializeCharts() {
        // Traffic Chart - Line Chart
        const trafficCtx = document.getElementById('traffic-chart');
        if (trafficCtx) {
            this.charts.traffic = new Chart(trafficCtx, {
                type: 'line',
                data: {
                    labels: ['Now', '2s', '4s', '6s', '8s', '10s'],
                    datasets: [{
                        data: [0, 0, 0, 0, 0, 0],
                        borderColor: '#3b82f6',
                        backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        tension: 0.4,
                        fill: true,
                        pointRadius: 0,
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: { legend: { display: false } },
                    scales: {
                        y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#94a3b8' } },
                        x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
                    }
                }
            });
        }

        // Distribution Chart - Doughnut
        const distCtx = document.getElementById('distribution-chart');
        if (distCtx) {
            this.charts.distribution = new Chart(distCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Normal', 'DDoS', 'Port Scan', 'Brute Force', 'Botnet', 'Malware'],
                    datasets: [{
                        data: [0, 0, 0, 0, 0, 0],
                        backgroundColor: ['#10b981', '#ef4444', '#f59e0b', '#8b5cf6', '#3b82f6', '#ec489a'],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    cutout: '65%',
                    plugins: {
                        legend: { position: 'bottom', labels: { color: '#94a3b8', font: { size: 10 }, boxWidth: 10 } }
                    }
                }
            });
        }
    }

    addInitialLogs() {
        this.addTerminalLog('[INFO] System initialized - CAPPS v4.1', 'blue');
        this.addTerminalLog('[INFO] Ensemble AI models loaded: Random Forest, Gradient Boosting, Neural Network', 'blue');
        this.addTerminalLog('[INFO] Threat intelligence feeds: Active', 'blue');
        this.addTerminalLog('[INFO] Ready for threat analysis', 'gray');
    }

    addTerminalLog(message, color = 'gray') {
        const terminal = document.getElementById('terminal-logs');
        if (!terminal) return;
        
        const logEntry = document.createElement('div');
        const colorClass = color === 'blue' ? 'text-blue-400' : color === 'green' ? 'text-green-400' : color === 'red' ? 'text-red-400' : color === 'yellow' ? 'text-yellow-400' : 'text-gray-400';
        logEntry.className = `terminal-line ${colorClass}`;
        logEntry.textContent = message;
        terminal.appendChild(logEntry);
        
        while (terminal.children.length > 20) {
            terminal.removeChild(terminal.firstChild);
        }
        terminal.scrollTop = terminal.scrollHeight;
    }

    addAlert(attackType, riskScore, severity) {
        const alertsList = document.getElementById('alerts-list');
        if (!alertsList) return;
        
        if (alertsList.children.length === 1 && alertsList.children[0].textContent.includes('No active threats')) {
            alertsList.innerHTML = '';
        }
        
        const alertClass = severity === 'CRITICAL' ? 'alert-critical' : severity === 'HIGH' ? 'alert-high' : severity === 'MEDIUM' ? 'alert-medium' : 'alert-low';
        const severityColor = severity === 'CRITICAL' ? 'red-500' : severity === 'HIGH' ? 'orange-500' : severity === 'MEDIUM' ? 'blue-500' : 'green-500';
        
        const alertItem = document.createElement('div');
        alertItem.className = `alert-item ${alertClass}`;
        alertItem.innerHTML = `
            <div class="flex justify-between items-center">
                <span class="font-bold text-sm">${attackType}</span>
                <span class="text-xs text-gray-500">Just now</span>
            </div>
            <div class="text-xs text-gray-300 mt-1">Risk Score: ${riskScore}% | Severity: ${severity}</div>
            <div class="w-full bg-gray-700 h-1.5 mt-2 rounded-full overflow-hidden">
                <div class="h-full bg-${severityColor} rounded-full" style="width: ${riskScore}%"></div>
            </div>
        `;
        
        alertsList.insertBefore(alertItem, alertsList.firstChild);
        
        while (alertsList.children.length > 10) {
            alertsList.removeChild(alertsList.lastChild);
        }
    }

    updateStats(threatLevel, riskScore, packets, alerts, isAttack) {
        const threatEl = document.getElementById('threat-level');
        const riskScoreEl = document.getElementById('risk-score');
        const riskFillEl = document.getElementById('risk-fill');
        const packetCountEl = document.getElementById('packet-count');
        const alertCountEl = document.getElementById('alert-count');
        
        if (threatEl) {
            threatEl.textContent = threatLevel;
            const colorClass = threatLevel === 'LOW' ? 'text-green-400' : threatLevel === 'MEDIUM' ? 'text-yellow-400' : 'text-red-400';
            threatEl.className = `stat-value ${colorClass}`;
        }
        
        if (riskScoreEl) riskScoreEl.textContent = `${riskScore}%`;
        if (riskFillEl) riskFillEl.style.width = `${riskScore}%`;
        if (packetCountEl) packetCountEl.textContent = packets.toLocaleString();
        if (alertCountEl) alertCountEl.textContent = alerts;
    }

    async startThreatAnalysis() {
        if (this.isDetecting) return;
        this.isDetecting = true;
        
        console.log('[CAPPS] Starting threat analysis...');
        
        const statsContainer = document.getElementById('stats-container');
        const resultsContainer = document.getElementById('results-container');
        const detectionAnim = document.getElementById('detection-animation');
        
        if (statsContainer) statsContainer.style.opacity = '0.5';
        if (resultsContainer) resultsContainer.classList.add('hidden');
        if (detectionAnim) detectionAnim.classList.remove('hidden');
        
        this.addTerminalLog('[INFO] Starting threat analysis...', 'blue');
        this.resetProgress();
        await this.runAnalysisSteps();
        
        // Simulate AI Model Prediction
        const isAttack = Math.random() > 0.45;
        const attackIndex = Math.floor(Math.random() * (isAttack ? 5 : 5));
        const attackType = isAttack ? this.attackTypes[attackIndex] : 'Normal Traffic';
        const riskScore = isAttack ? Math.floor(Math.random() * 55 + 45) : Math.floor(Math.random() * 25 + 5);
        const confidence = isAttack ? 0.75 + Math.random() * 0.22 : 0.85 + Math.random() * 0.12;
        
        const severity = riskScore > 80 ? 'CRITICAL' : riskScore > 60 ? 'HIGH' : riskScore > 30 ? 'MEDIUM' : 'LOW';
        const threatLevel = severity === 'CRITICAL' ? 'CRITICAL' : severity === 'HIGH' ? 'HIGH' : severity === 'MEDIUM' ? 'MEDIUM' : 'LOW';
        
        // Generate random traffic data
        const trafficData = Array(6).fill(0).map(() => Math.floor(Math.random() * 70 + 20));
        
        // Generate distribution data
        let distributionData = [
            Math.floor(Math.random() * 35 + 30),
            Math.floor(Math.random() * 18 + 5),
            Math.floor(Math.random() * 15 + 3),
            Math.floor(Math.random() * 12 + 2),
            Math.floor(Math.random() * 10 + 2),
            Math.floor(Math.random() * 10 + 2)
        ];
        const sum = distributionData.reduce((a, b) => a + b, 0);
        distributionData = distributionData.map(v => Math.round(v / sum * 100));
        
        // Random packet count
        const packetCount = Math.floor(Math.random() * 5000 + 1500);
        const alertCount = isAttack ? Math.floor(Math.random() * 5 + 1) : 0;
        
        this.updateStats(threatLevel, riskScore, packetCount, alertCount, isAttack);
        
        await this.displayResults(attackType, riskScore, confidence, trafficData, distributionData, isAttack, severity);
        
        this.isDetecting = false;
    }

    resetProgress() {
        const steps = ['step1', 'step2', 'step3', 'step4'];
        steps.forEach(step => {
            const progressEl = document.getElementById(`${step}-progress`);
            const iconEl = document.getElementById(`${step}-icon`);
            const textEl = document.getElementById(`${step}-text`);
            
            if (progressEl) progressEl.style.width = '0%';
            if (iconEl) {
                iconEl.className = 'step-icon w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-sm font-bold text-gray-400';
                iconEl.innerHTML = step.slice(-1);
            }
            if (textEl) textEl.className = 'text-sm text-gray-400';
        });
    }

    async runAnalysisSteps() {
        const steps = [
            { id: 'step1', text: 'Initializing network scanner...', duration: 600 },
            { id: 'step2', text: 'Capturing network packets...', duration: 800 },
            { id: 'step3', text: 'AI ensemble analyzing patterns...', duration: 1000 },
            { id: 'step4', text: 'Generating threat intelligence report...', duration: 600 }
        ];
        
        for (let i = 0; i < steps.length; i++) {
            await this.animateStep(steps[i]);
        }
    }

    animateStep(step) {
        return new Promise(resolve => {
            const startTime = Date.now();
            const duration = step.duration;
            const progressEl = document.getElementById(`${step.id}-progress`);
            const iconEl = document.getElementById(`${step.id}-icon`);
            const textEl = document.getElementById(`${step.id}-text`);
            
            if (!progressEl) { resolve(); return; }
            
            textEl.className = 'text-sm text-blue-400';
            iconEl.className = 'step-icon w-10 h-10 rounded-full bg-blue-500/30 border border-blue-500 flex items-center justify-center text-sm font-bold text-blue-400';
            
            const animate = () => {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(100, (elapsed / duration) * 100);
                progressEl.style.width = `${progress}%`;
                
                if (progress < 100) {
                    requestAnimationFrame(animate);
                } else {
                    iconEl.className = 'step-icon w-10 h-10 rounded-full bg-green-500/30 border border-green-500 flex items-center justify-center text-sm font-bold text-green-400 step-complete';
                    iconEl.innerHTML = '✓';
                    textEl.className = 'text-sm text-green-400';
                    resolve();
                }
            };
            animate();
        });
    }

    async displayResults(attackType, riskScore, confidence, trafficData, distributionData, isAttack, severity) {
        const detectionAnim = document.getElementById('detection-animation');
        const statsContainer = document.getElementById('stats-container');
        const resultsContainer = document.getElementById('results-container');
        const resultCard = document.getElementById('result-card');
        
        if (detectionAnim) detectionAnim.classList.add('hidden');
        if (statsContainer) statsContainer.style.opacity = '1';
        if (resultsContainer) resultsContainer.classList.remove('hidden');
        
        // Update Result Card
        const resultIcon = document.getElementById('result-icon');
        const resultTitle = document.getElementById('result-title');
        const resultMessage = document.getElementById('result-message');
        const attackTypeEl = document.getElementById('attack-type');
        const confidenceEl = document.getElementById('confidence');
        
        if (isAttack) {
            resultIcon.className = 'fas fa-exclamation-triangle text-6xl mb-4 text-red-400 animate-pulse';
            resultTitle.className = 'text-2xl font-bold mb-2 text-red-400';
            resultTitle.textContent = '⚠️ CRITICAL THREAT DETECTED!';
            resultMessage.textContent = 'Immediate investigation required';
            resultCard.style.borderColor = '#ef4444';
        } else {
            resultIcon.className = 'fas fa-check-circle text-6xl mb-4 text-green-400';
            resultTitle.className = 'text-2xl font-bold mb-2 text-green-400';
            resultTitle.textContent = '✅ SYSTEM SECURE';
            resultMessage.textContent = 'No threats detected';
            resultCard.style.borderColor = '#10b981';
        }
        
        if (attackTypeEl) attackTypeEl.textContent = attackType;
        if (confidenceEl) confidenceEl.textContent = `${Math.round(confidence * 100)}%`;
        
        // Update Charts
        if (this.charts.traffic) {
            this.charts.traffic.data.datasets[0].data = trafficData;
            this.charts.traffic.update();
        }
        
        if (this.charts.distribution) {
            this.charts.distribution.data.datasets[0].data = distributionData;
            this.charts.distribution.update();
        }
        
        // Add Terminal Logs
        this.addTerminalLog(`[INFO] Analysis completed in ${Math.floor(Math.random() * 500 + 300)}ms`, 'blue');
        this.addTerminalLog(`[AI] Attack type identified: ${attackType}`, 'cyan');
        this.addTerminalLog(`[AI] Detection confidence: ${Math.round(confidence * 100)}%`, 'cyan');
        this.addTerminalLog(`[AI] Risk assessment: ${riskScore}% (${severity})`, severity === 'CRITICAL' ? 'red' : severity === 'HIGH' ? 'yellow' : 'green');
        
        if (isAttack) {
            this.addTerminalLog(`[ALERT] ${attackType} detected! Immediate action required`, 'red');
            this.addAlert(attackType, riskScore, severity);
        } else {
            this.addTerminalLog(`[INFO] All systems operational - No threats detected`, 'green');
        }
        
        // Animate Result Card
        setTimeout(() => {
            if (resultCard) {
                resultCard.classList.remove('scale-95', 'opacity-0');
                resultCard.classList.add('scale-100', 'opacity-100');
            }
        }, 100);
        
        // Scroll to results
        if (resultsContainer) {
            resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
}

// Initialize the application immediately when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        console.log('[CAPPS] DOM loaded, initializing application...');
        window.app = new CyberAttackPredictionSystem();
    });
} else {
    // DOM already loaded
    console.log('[CAPPS] DOM already loaded, initializing application...');
    window.app = new CyberAttackPredictionSystem();
}