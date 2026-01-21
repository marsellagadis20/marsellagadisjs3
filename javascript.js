function logDescriptionLength() {
    const description = document.getElementById('description').value;
    const length = description.length;
    console.log('Description length:', length);
}

function submitBiodata() {
    const name = document.getElementById('name').value.trim();
    const age = document.getElementById('age').value.trim();
    const hobby = document.getElementById('hobby').value.trim();
    const description = document.getElementById('description').value.trim();

    if (!name || !age || !hobby || !description) {
        alert('Please fill in all fields!');
        return false;
    }

    document.getElementById('previewName').innerText = name;
    document.getElementById('previewAge').innerText = age;
    document.getElementById('previewHobby').innerText = hobby;
    document.getElementById('previewDescription').innerText = description;
    document.getElementById('preview').style.display = 'block';

    alert('Biodata submitted successfully!');

    return false;
}

function clearForm() {
    document.getElementById('biodataForm').reset();
    document.getElementById('preview').style.display = 'none';
    document.getElementById('searchInput').value = '';
    alert('Form cleared!');
}

// Diperbarui: Fungsi untuk input onkeyup - Sekarang mencari hobby
function handleKeyUp() {
    const searchValue = document.getElementById('searchInput').value.trim().toLowerCase(); // Ambil input, trim, dan lowercase untuk pencarian case-insensitive
    const previewHobby = document.getElementById('previewHobby').innerText.toLowerCase(); // Ambil hobby dari preview
    const length = searchValue.length;
    
    console.log('Search input length:', length); // Logging panjang seperti sebelumnya
    
    // Jika preview belum ada (belum submit), beri pesan
    if (!previewHobby) {
        console.log('No biodata submitted yet. Please submit first.');
        return;
    }
    
    // Cek apakah searchValue cocok dengan hobby (partial match)
    if (previewHobby.includes(searchValue) && searchValue !== '') {
        console.log('Match found! Hobby matches:', previewHobby);
        alert('Hobby match found: ' + previewHobby); // Output alert jika cocok
    } else if (searchValue !== '') {
        console.log('No match for:', searchValue);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const descriptionInput = document.getElementById('description');
    if (descriptionInput) {
        descriptionInput.addEventListener('input', logDescriptionLength);
    }
});