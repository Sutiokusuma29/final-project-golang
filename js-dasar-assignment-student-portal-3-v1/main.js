function process_argv() {
    const { argv } = process;
    const result = studentData(argv[2], argv[3]);

    return result;
}

function studentData(name, studentId) {
    const prodi = studentId.slice(4,6);

    let namaProdi;

    // Menggunakan switch case untuk menentukan nama program studi (prodi)
    switch (prodi) {
        case "21":
            namaProdi = "Ekonomi";
            break;
        case "22":
            namaProdi = "Manajemen";
            break;
        case "23":
            namaProdi = "Akuntansi";
            break;
        case "31":
            namaProdi = "Administrasi Publik";
            break;
        case "32":
            namaProdi = "Administrasi Bisnis";
            break;
        case "33":
            namaProdi = "Hubungan Internasional";
            break;
        case "41":
            namaProdi = "Teknik Sipil";
            break;
        case "42":
            namaProdi = "Arsitektur";
            break;
        case "51":
            namaProdi = "Matematika";
            break;
        case "52":
            namaProdi = "Fisika";
            break;
        case "53":
            namaProdi = "Informatika";
            break;
        default:
            return "Invalid Student's ID";
    }


    let facultyList = [
        ["Fakultas Ekonomi", "Ekonomi"],
        ["Fakultas Ekonomi", "Manajemen"],
        ["Fakultas Ekonomi", "Akuntansi"],
        ["Fakultas Ilmu Sosial dan Politik", "Administrasi Publik"],
        ["Fakultas Ilmu Sosial dan Politik", "Administrasi Bisnis"],
        ["Fakultas Ilmu Sosial dan Politik", "Hubungan Internasional"],
        ["Fakultas Teknik", "Teknik Sipil"],
        ["Fakultas Teknik", "Arsitektur"],
        ["Fakultas Teknologi Informasi dan Sains", "Matematika"],
        ["Fakultas Teknologi Informasi dan Sains", "Fisika"],
        ["Fakultas Teknologi Informasi dan Sains", "Informatika"],
    ];
    let namaFakultas = (facultyList.find(val => val.includes(namaProdi)) || [])[0];
    const namaDosen = getLecturer(namaProdi);

    return {
        id: studentId,
        name: name,
        prody: namaProdi,
        faculty: namaFakultas,
        thesisLecturer: namaDosen
    };
}

function getLecturer(prody) {
    const lecturerList = [
        ["Dr. Ulbert Silalahi, Drs., MA.", "Administrasi Publik"],
        ["Prof. Dr. Martinus Yuwana Marjuka, M.Si.", "Ekonomi"],
        ["Dott. Thomas Anung Basuki, ST., MKom.", "Informatika"],
        ["Dr. Cecilia Lauw Giok Swan, Ir., M.T.", "Teknik Sipil"],
        ["Catharina Tan Lian Soei,Dra.,MM.", "Manajemen"],
        ["Aldyfra Luhulima Lukman, S.T., M.T., Ph.D.", "Arsitektur"],
        ["Sapta Dwikardana, Drs., M.Si., Ph.D.", "Hubungan Internasional"],
        ["Agus, S.Sos., BAC., MBA., M.Phil", "Administrasi Bisnis"],
        ["Dr. Julius Dharma Lesmono, SSi., SE., MT., MSc.", "Matematika"],
        ["Liem Chin, SSi., MSi.", "Fisika"],
        ["Dr. Elizabeth Tiur Manurung, M.Si.,Ak., CA., CIRR.", "Akuntansi"],
    ];
    let namaDosen = (lecturerList.find(val => val.includes(prody)) || [])[0];
    return namaDosen;
}

// Dilarang menghapus/mangganti code dibawah ini!!!
if (process.env.NODE_ENV !== "test") {
    console.log(process_argv());
}

module.exports = {
    studentData,
    getLecturer,
};
