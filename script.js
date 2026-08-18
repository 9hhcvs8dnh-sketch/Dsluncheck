// 💡 아이콘 클릭 시 도움말 토글 함수
function toggleTooltip() {
    const tooltip = document.getElementById('tooltipBox');
    if (tooltip.style.display === 'block') {
        tooltip.style.display = 'none';
    } else {
        tooltip.style.display = 'block';
    }
}

// 시뮬레이션 계산 로직
function runSimulation() {
    const students = parseFloat(document.getElementById('totalStudents').value);
    const lines = parseFloat(document.getElementById('numLines').value);
    const serviceTime = parseFloat(document.getElementById('avgServiceTime').value);
    const peak = parseFloat(document.getElementById('peakFactor').value);

    const throughputPerMin = (60 / serviceTime) * lines;
    const baseWait = (students / throughputPerMin) * 0.35;
    
    const avgWait = (baseWait * peak).toFixed(1);
    const maxWait = (avgWait * 2.1).toFixed(1);
    const maxQueue = Math.round((students / lines) * 0.25 * peak);
    const utilRate = Math.min(Math.round((students / (throughputPerMin * 20)) * 100), 96);

    document.getElementById('resAvgWait').innerText = avgWait + "분";
    document.getElementById('resMaxWait').innerText = maxWait + "분";
    document.getElementById('resMaxQueue').innerText = maxQueue + "명";
    document.getElementById('resUtilRate').innerText = utilRate + "%";

    let commentElement = document.getElementById('aiInterpretation');
    if (avgWait > 6) {
        commentElement.innerHTML = 
            `🤖 <strong>LunchFlow AI 분석:</strong> 현재 설정값 기준 평균 대기시간이 <strong>${avgWait}분</strong>으로 다소 높습니다. 13:00~13:20 피크 타임에 학생 유입이 집중되므로, <strong>학년별 입장 시간 분산</strong>이나 <strong>배식대 추가</strong> 시나리오를 적용하면 대기시간을 크게 단축할 수 있습니다.`;
    } else {
        commentElement.innerHTML = 
            `🤖 <strong>LunchFlow AI 분석:</strong> 현재 시스템은 비교적 원활하게 운영되고 있습니다 (평균 대기 ${avgWait}분). 병목 현상이 최소화된 상태이나, 특정 코너의 배식 속도를 조금만 줄여도 효율이 극대화됩니다.`;
    }

    const resultSection = document.getElementById('result-section');
    resultSection.style.display = 'block';
    resultSection.scrollIntoView({ behavior: 'smooth' });
}
