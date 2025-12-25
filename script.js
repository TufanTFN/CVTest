function update() {
    const ids = [
        'name', 'dob', 'sex', 'marital', 'lga', 'nation', 'state', 'address', 'phone', 'email',
        'pri', 'pri-s', 'pri-e', 'sec', 'sec-s', 'sec-e', 'uni', 'uni-s', 'uni-e',
        'c1', 'c1-d', 'c2', 'c2-d', 'c3', 'c3-d', 'hobbies', 'ref1', 'ref2', 'ref3', 'skills'
    ];

    ids.forEach(id => {
        const inputVal = document.getElementById('in-' + id).value;
        const outEl = document.getElementById('out-' + id);
        if (outEl) outEl.innerText = inputVal;
    });

    // Optional Section Logic: Skills
    const skillsVal = document.getElementById('in-skills').value;
    const skillsSec = document.getElementById('sec-skills');
    if (skillsVal.trim() === "") {
        skillsSec.classList.add('hidden');
    } else {
        skillsSec.classList.remove('hidden');
    }
}

function downloadPDF() {
    const element = document.getElementById('cv-content');
    const name = document.getElementById('in-name').value || "Curriculum_Vitae";
    
    const opt = {
        margin: 0,
        filename: name.replace(/\s+/g, '_') + '.pdf',
        image: { type: 'jpeg', quality: 1 },
        html2canvas: { scale: 3, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
}

window.onload = update;