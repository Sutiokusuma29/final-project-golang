function process_argv() {
    const { argv } = process;
    const result = krsApplication(argv[2], argv[3], argv[4]);
    // [
    //     '/path/to/node',        // argv[0]
    //     '/path/to/app.js',      // argv[1]
    //     'John',                 // argv[2]
    //     'Math',                 // argv[3]
    //     '2023'                  // argv[4]
    //   ]

    return result;
}

function krsApplication(name, programId, gpa) {
if (gpa < 0 || gpa > 4){
    return "Invalid gpa number";
}
switch(programId){
    case 'ACC':
        programId ='Akuntansi';
    break;
    case 'HIN':
        programId ='Hubungan Internasional';
    break;
    case 'IAB':
        programId ='Ilmu Administrasi Bisnis';
    break;
    case 'IAP':
        programId ='Ilmu Administrasi Publik';
    break;
    case 'MJN':
        programId ='Manajemen';
    break;
    case 'TKM':
        programId ='Teknik Kimia';
    break;
    default:
        return 'Invalid program ID'

}

let sks;
 if ( gpa > 2.99){
    sks = 24;
    return `Hallo ${name}, berdasarkan IP semester lalu sebesar ${gpa}, kamu dapat mengambil SKS sebanyak ${sks} SKS untuk semester depan.`;
 }
 else if ( gpa >= 2.5){
    sks = 21;
    return `Hallo ${name}, berdasarkan IP semester lalu sebesar ${gpa}, kamu diwajibkan melakukan bimbingan dengan dosen pembimbing pada prodi ${programId} dan hanya dapat mengambil SKS sebanyak ${sks} SKS untuk semester depan.`;
 }
 else if  ( gpa >= 2){
    sks = 18;
    return `Hallo ${name}, berdasarkan IP semester lalu sebesar ${gpa}, kamu diwajibkan melakukan bimbingan dengan dosen pembimbing pada prodi ${programId} dan hanya dapat mengambil SKS sebanyak ${sks} SKS untuk semester depan.`;
 }
 else if( gpa >= 1.5){
    sks = 15;
    return `Hallo ${name}, berdasarkan IP semester lalu sebesar ${gpa}, kamu diwajibkan melakukan bimbingan dengan dosen pembimbing pada prodi ${programId} dan hanya dapat mengambil SKS sebanyak ${sks} SKS untuk semester depan.`;
 }else if(gpa >= 0){
    sks = 12;
    return `Hallo ${name}, berdasarkan IP semester lalu sebesar ${gpa}, kamu diwajibkan melakukan bimbingan dengan dosen pembimbing pada prodi ${programId} dan hanya dapat mengambil SKS sebanyak ${sks} SKS untuk semester depan.`;
 }
 else {
    return `Hallo ${name}, berdasarkan IP semester lalu sebesar ${gpa}, kamu diwajibkan melakukan bimbingan dengan dosen pembimbing pada prodi ${programId} dan hanya dapat mengambil SKS sebanyak ${sks} SKS untuk semester depan.`
 }

     

}

// Dilarang menghapus/mangganti code dibawah ini!!!
if (process.env.NODE_ENV !== "test") {
    console.log(process_argv());
}
console.log('Joel', 'IAB', '3');//Halo Joel, berdasarkan IP semester lalu sebesar 3, kamu dapat mengambil SKS sebanyak 24 SKS untuk semester depan.
console.log('Ellie', 'HIN', '2.2');//Halo Ellie, berdasarkan IP semester lalu sebesar 2.2, kamu diwajibkan melakukan bimbingan dengan dosen pembimbing pada prodi Hubungan Internasional dan hanya dapat mengambil SKS sebanyak 18 SKS untuk semester depan.
console.log('Tommy ', 'ACC', '4.1');//Tommy memiliki GPA sebesar 4.1 sehingga output yang didapatkan'Invalid gpa number'.
module.exports = krsApplication;
