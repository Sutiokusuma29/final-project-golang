function process_argv() {
    const { argv } = process;
    const result = studentStatus(argv[2], argv[3]);

    return result;
}


function studentStatus(name, studentId) {
    let namaFakultas = '';
    let tahunFakultas = '';
    let unikProdi = '';
    let nim = '';
    if (studentId.length === 12){
        namaFakultas = studentId.slice(0,2);
        tahunFakultas = studentId.slice(2,6);
        unikProdi = studentId.slice(6,8)
        nim = studentId.slice(8,12);
    }else if(studentId.length === 14){
        namaFakultas = studentId.slice(0,4);
        tahunFakultas = studentId.slice(4,8);
        unikProdi = studentId.slice(8,10)
        nim = studentId.slice(10,14);
    }else if (studentId.length === 15){
        namaFakultas = studentId.slice(0,5);
        tahunFakultas = studentId.slice(5,9);
        unikProdi = studentId.slice(9,11)
        nim = studentId.slice(11,15);
    }else {
        return 'Invalid Student ID';
    }

    
    switch (namaFakultas) {
        case 'FE':
            namaFakultas = 'Fakultas Ekonomi';
            break;
        case 'FISIP':
            namaFakultas = 'Fakultas Ilmu Sosial dan Politik';
            break;
        case 'FT':
            namaFakultas = 'Fakultas Teknik';
            break;
        case 'FTIS':
            namaFakultas = 'Fakultas Teknologi Informasi dan Sains';
            break;
        default:
            return 'Invalid Faculty Code';
    }

    
    switch(unikProdi){
        case '21':
            unikProdi ='Ekonomi';
        break;
        case '22':
            unikProdi ='Manajemen';
        break;
        case '23':
            unikProdi ='Akuntansi';
        break;
        case '31':
            unikProdi ='Administrasi Publik';
        break;
        case '32':
            unikProdi ='Administrasi Bisnis';
        break;
        case '33':
            unikProdi ='Hubungan Internasional';
        break;
        case '41':
            unikProdi ='Teknik Sipil';
        break;
        case '42':
            unikProdi ='Arsitektur';
        break;
        case '51':
            unikProdi ='Matematika';
        break;
        case '52':
            unikProdi ='Fisika';
        break;
        case '53':
            unikProdi ='Informatika';
        break;
        default:
            return 'Invalid Student ID'
    
    }

    return `Mahasiswa a.n ${name} terdaftar sebagai mahasiswa Program Studi ${unikProdi} pada ${namaFakultas} sejak tahun ${tahunFakultas}.`

}


// Dilarang menghapus/mangganti code dibawah ini!!!
if (process.env.NODE_ENV !== "test") {
    console.log(process_argv());
}

module.exports = studentStatus;
