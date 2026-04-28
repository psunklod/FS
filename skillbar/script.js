const skills = [];

function createSkillBar(skillName, percentage) {
    const skillBar = document.createElement('div');
    skillBar.className = 'skill-bar';
    
    skillBar.innerHTML = `
        <div class="skill-label">${skillName}</div>
        <div class="skill-track">
            <div class="skill-fill" style="width: ${percentage}%"></div>
        </div>
        <div class="skill-percentage">${percentage}%</div>
    `;
    
    return skillBar;
}

function addSkill() {
    const nameInput = document.getElementById('skillName');
    const percentageInput = document.getElementById('skillPercentage');
    const name = nameInput.value.trim();
    const percentage = parseInt(percentageInput.value);
    
    if (name === '' || isNaN(percentage) || percentage < 0 || percentage > 100) {
        alert('Please enter a valid skill name and percentage (0-100)');
        return;
    }
    
    skills.push({ name: name, percentage: percentage });
    document.getElementById('skills-container').appendChild(createSkillBar(name, percentage));
    
    nameInput.value = '';
    percentageInput.value = '';
    nameInput.focus();
}

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('addBtn').addEventListener('click', addSkill);
    
    document.getElementById('skillPercentage').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') addSkill();
    });
});
