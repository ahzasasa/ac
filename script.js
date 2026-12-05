document.addEventListener('DOMContentLoaded', () => {
    // nilai organisasi
    const skillsData = {
        inklusif: {
            title: 'INKLUSIF',
            desc: 'Inklusif merupakan nilai yang menekankan pentingnya keterbukaan dan kesetaraan dalam memberikan ruang bagi seluruh elemen Himasta untuk berpartisipasi, berkontribusi, serta mengembangkan potensinya. Nilai ini diwujudkan melalui sikap saling menghargai perbedaan pendapat, latar belakang, kemampuan, dan pengalaman, tanpa membatasi kesempatan seseorang untuk terlibat dalam organisasi. Dengan menerapkan nilai inklusif, Himasta diharapkan mampu menjadi rumah bersama yang dapat merangkul seluruh mahasiswa Statistika lintas angkatan serta menciptakan lingkungan organisasi yang terbuka, nyaman, dan saling mendukung.'
        },
        kolaboratif: {
            title: 'KOLABORATIF',
            desc: 'Kolaboratif merupakan nilai yang menekankan pentingnya kerja sama dan sinergi antaranggota maupun antarbidang dalam mencapai tujuan organisasi. Nilai ini diwujudkan melalui keterbukaan dalam bertukar gagasan, pembagian peran dan tanggung jawab yang proporsional, serta koordinasi yang efektif dalam setiap pelaksanaan program kerja. Selain itu, kolaborasi juga menjadi sarana bagi Himasta untuk membangun hubungan dan kerja sama dengan pihak eksternal. Dengan menerapkan nilai kolaboratif, Himasta diharapkan mampu memperkuat rasa kebersamaan, mengoptimalkan potensi dan sumber daya yang dimiliki, serta menghasilkan kontribusi organisasi yang lebih optimal dan berdampak luas.'
        },
        progresif: {
            title: 'PROGRESIF',
            desc: 'Progresif merupakan nilai yang menekankan semangat untuk terus berkembang, beradaptasi, dan melakukan pembaruan dalam menghadapi dinamika organisasi maupun kebutuhan mahasiswa. Nilai ini diwujudkan melalui keberanian untuk mengevaluasi pelaksanaan program kerja, terbuka terhadap kritik dan saran, serta menghadirkan gagasan dan inovasi yang relevan dengan permasalahan yang dihadapi. Dengan menerapkan nilai progresif, Himasta diharapkan tidak hanya mempertahankan hal-hal baik yang telah dibangun sebelumnya, tetapi juga mampu melakukan perbaikan secara berkelanjutan sehingga menjadi organisasi yang responsif, adaptif, dan memiliki daya saing.'
        },
        keberlanjutan: {
            title: 'KEBERLANJUTAN',
            desc: 'Berkelanjutan merupakan nilai yang menekankan pentingnya kesinambungan dalam setiap proses pengembangan organisasi, baik dari segi sumber daya manusia, sistem kerja, maupun pelaksanaan program. Nilai ini diwujudkan melalui pengelolaan pengetahuan dan dokumentasi yang baik, proses regenerasi yang terarah, serta evaluasi terhadap program kerja agar setiap pengalaman dapat menjadi pembelajaran bagi kepengurusan berikutnya. Dengan menerapkan nilai berkelanjutan, Himasta diharapkan mampu membangun fondasi organisasi yang kuat, menjaga keberlangsungan program yang memberikan manfaat, serta memastikan setiap kontribusi dapat diteruskan dan dikembangkan oleh generasi selanjutnya.'
        }
    };

    const skillSlots = document.querySelectorAll('.skill-grid:not(#budayaGrid) .skill-slot');
    const skillTitle = document.getElementById('skillTitle');
    const skillDesc = document.getElementById('skillDesc');

    skillSlots.forEach(slot => {
        slot.addEventListener('click', () => {
            skillSlots.forEach(s => s.classList.remove('active'));
            slot.classList.add('active');
            const key = slot.dataset.skill;
            if (skillsData[key] && skillTitle && skillDesc) {
                skillTitle.textContent = skillsData[key].title;
                skillDesc.textContent = skillsData[key].desc;
            }
        });
    });

    // penjabaran budaya organisasi, nilai organisasi
    const nilaiBudayaData = {
        // budaya organisasi
        keterbukaan: {
            kategori: 'BUDAYA ORGANISASI',
            judul: 'KETERBUKAAN DAN KOMUNIKASI',
            isi: 'Budaya keterbukaan dan komunikasi menekankan pentingnya membangun hubungan organisasi yang dilandasi oleh kejujuran, kepercayaan, dan komunikasi dua arah. Budaya ini diwujudkan melalui keterbukaan dalam menyampaikan informasi, memberikan pendapat, menyampaikan kendala, serta menerima kritik dan saran dari seluruh elemen organisasi. Setiap anggota diharapkan memiliki ruang untuk menyampaikan pemikirannya tanpa merasa takut dihakimi. Dengan membangun budaya keterbukaan dan komunikasi, Himasta diharapkan mampu meminimalkan kesalahpahaman, memperkuat koordinasi, serta menciptakan lingkungan organisasi yang sehat dan transparan.'
        },
        kekeluargaan: {
            kategori: 'BUDAYA ORGANISASI',
            judul: 'KEKELUARGAAN DAN SALING MERANGKUL',
            isi: 'Budaya kekeluargaan dan saling merangkul menekankan pentingnya menciptakan hubungan antaranggota yang harmonis, saling peduli, dan dilandasi rasa memiliki terhadap organisasi. Budaya ini diwujudkan melalui sikap saling mengenal, menghargai, mendukung, serta memberikan perhatian terhadap kondisi dan kebutuhan sesama anggota, baik dalam lingkup bidang maupun lintas bidang. Setiap pengurus diharapkan tidak hanya hadir untuk menjalankan tanggung jawab organisasi, tetapi juga mampu menjadi bagian dari lingkungan yang memberikan rasa nyaman dan dukungan. Dengan menerapkan budaya ini, Himasta diharapkan mampu membangun ikatan emosional yang kuat sehingga setiap anggota merasa dihargai, dilibatkan, dan menjadi bagian penting dari organisasi.'
        },
        profesionalitas: {
            kategori: 'BUDAYA ORGANISASI',
            judul: 'PROFESIONALITAS DAN TANGGUNG JAWAB',
            isi: 'Budaya profesionalitas dan tanggung jawab menekankan pentingnya kesungguhan setiap anggota dalam menjalankan amanah dan peran yang diberikan. Budaya ini diwujudkan melalui kedisiplinan dalam memenuhi tanggung jawab, ketepatan waktu, komitmen terhadap kesepakatan, serta kemampuan untuk menyelesaikan tugas sesuai dengan standar yang telah ditetapkan. Setiap anggota juga diharapkan mampu memahami batas tanggung jawabnya, menjaga etika dalam berorganisasi, dan berani mempertanggungjawabkan setiap keputusan maupun pekerjaan yang dilakukan. Dengan menerapkan budaya profesionalitas dan tanggung jawab, Himasta diharapkan mampu menciptakan sistem kerja yang terarah, efektif, dan dapat dipercaya.'
        },
        evaluatif: {
            kategori: 'BUDAYA ORGANISASI',
            judul: 'EVALUATIF DAN ADAPTIF',
            isi: 'Budaya evaluatif dan adaptif menekankan pentingnya menjadikan setiap proses dan pengalaman organisasi sebagai bahan pembelajaran untuk melakukan perbaikan. Budaya ini diwujudkan melalui pelaksanaan evaluasi secara berkala, keterbukaan dalam menerima masukan, serta kemampuan untuk menyesuaikan strategi dan cara kerja terhadap perubahan situasi maupun kebutuhan organisasi. Evaluasi tidak hanya berorientasi pada pencarian kesalahan, tetapi juga menjadi ruang untuk menemukan solusi dan meningkatkan kualitas pelaksanaan tugas. Dengan menerapkan budaya evaluatif dan adaptif, Himasta diharapkan mampu terus berkembang, mengantisipasi berbagai tantangan, serta menjaga relevansi organisasi dalam memberikan kebermanfaatan bagi mahasiswa Statistika.'
        },

        // nilai organisasi
        inklusif: {
            kategori: 'NILAI ORGANISASI',
            judul: 'INKLUSIF',
            isi: 'Inklusif merupakan nilai yang menekankan pentingnya keterbukaan dan kesetaraan dalam memberikan ruang bagi seluruh elemen Himasta untuk berpartisipasi, berkontribusi, serta mengembangkan potensinya. Nilai ini diwujudkan melalui sikap saling menghargai perbedaan pendapat, latar belakang, kemampuan, dan pengalaman, tanpa membatasi kesempatan seseorang untuk terlibat dalam organisasi. Dengan menerapkan nilai inklusif, Himasta diharapkan mampu menjadi rumah bersama yang dapat merangkul seluruh mahasiswa Statistika lintas angkatan serta menciptakan lingkungan organisasi yang terbuka, nyaman, dan saling mendukung.'
        },
        kolaboratif: {
            kategori: 'NILAI ORGANISASI',
            judul: 'KOLABORATIF',
            isi: 'Kolaboratif merupakan nilai yang menekankan pentingnya kerja sama dan sinergi antaranggota maupun antarbidang dalam mencapai tujuan organisasi. Nilai ini diwujudkan melalui keterbukaan dalam bertukar gagasan, pembagian peran dan tanggung jawab yang proporsional, serta koordinasi yang efektif dalam setiap pelaksanaan program kerja. Selain itu, kolaborasi juga menjadi sarana bagi Himasta untuk membangun hubungan dan kerja sama dengan pihak eksternal. Dengan menerapkan nilai kolaboratif, Himasta diharapkan mampu memperkuat rasa kebersamaan, mengoptimalkan potensi dan sumber daya yang dimiliki, serta menghasilkan kontribusi organisasi yang lebih optimal dan berdampak luas.'
        },
        progresif: {
            kategori: 'NILAI ORGANISASI',
            judul: 'PROGRESIF',
            isi: 'Progresif merupakan nilai yang menekankan semangat untuk terus berkembang, beradaptasi, dan melakukan pembaruan dalam menghadapi dinamika organisasi maupun kebutuhan mahasiswa. Nilai ini diwujudkan melalui keberanian untuk mengevaluasi pelaksanaan program kerja, terbuka terhadap kritik dan saran, serta menghadirkan gagasan dan inovasi yang relevan dengan permasalahan yang dihadapi. Dengan menerapkan nilai progresif, Himasta diharapkan tidak hanya mempertahankan hal-hal baik yang telah dibangun sebelumnya, tetapi juga mampu melakukan perbaikan secara berkelanjutan sehingga menjadi organisasi yang responsif, adaptif, dan memiliki daya saing.'
        },
        keberlanjutan: {
            kategori: 'NILAI ORGANISASI',
            judul: 'KEBERLANJUTAN',
            isi: 'Berkelanjutan merupakan nilai yang menekankan pentingnya kesinambungan dalam setiap proses pengembangan organisasi, baik dari segi sumber daya manusia, sistem kerja, maupun pelaksanaan program. Nilai ini diwujudkan melalui pengelolaan pengetahuan dan dokumentasi yang baik, proses regenerasi yang terarah, serta evaluasi terhadap program kerja agar setiap pengalaman dapat menjadi pembelajaran bagi kepengurusan berikutnya. Dengan menerapkan nilai berkelanjutan, Himasta diharapkan mampu membangun fondasi organisasi yang kuat, menjaga keberlangsungan program yang memberikan manfaat, serta memastikan setiap kontribusi dapat diteruskan dan dikembangkan oleh generasi selanjutnya.'
        }
    };

    const nbSlots = document.querySelectorAll('.nb-slot');
    nbSlots.forEach(slot => {
        slot.addEventListener('click', () => {
            nbSlots.forEach(s => s.classList.remove('active'));
            slot.classList.add('active');

            const key = slot.dataset.nb;
            const item = nilaiBudayaData[key];
            if (item) {
                openModal(item.judul, `<p>${item.isi}</p>`);
            }
        });
    });

    // penjabaran sistem kerja
    const sistemKerjaData = {
        koordinasi: {
            judul: '01. KOORDINASI DAN KOMUNIKASI ORGANISASI',
            isi: 'Koordinasi dilaksanakan secara terstruktur dan berjenjang sesuai dengan fungsi serta tanggung jawab masing-masing elemen organisasi, mulai dari Ketua Himpunan, Wakil Ketua, BPH, hingga bidang dan tim. Setiap bidang diharapkan membangun komunikasi internal yang terbuka serta memperkuat koordinasi lintas bidang untuk menciptakan keselarasan dalam menjalankan tugas dan program kerja. Selain itu, setiap pengurus diberikan ruang untuk menyampaikan aspirasi, perkembangan, maupun kendala agar tercipta lingkungan organisasi yang komunikatif dan responsif.'
        },
        pembagian: {
            judul: '02. PEMBAGIAN TUGAS DAN TANGGUNG JAWAB',
            isi: 'Setiap pengurus menjalankan tugas dan tanggung jawab sesuai dengan posisi, fungsi, serta kapasitas yang dimiliki. Pembagian kerja dilakukan secara proporsional dengan memperhatikan pemerataan beban kerja agar tidak terjadi ketimpangan tanggung jawab antaranggota. Setiap pengurus diharapkan memiliki inisiatif, komitmen, dan rasa kepemilikan terhadap amanah yang diberikan, sehingga keberjalanan organisasi tidak hanya bergantung pada instruksi pimpinan, tetapi juga didukung oleh kesadaran dan tanggung jawab setiap individu.'
        },
        perencanaan: {
            judul: '03. PERENCANAAN DAN PELAKSANAAN PROGRAM KERJA',
            isi: 'Setiap program kerja disusun berdasarkan kebutuhan mahasiswa, tujuan organisasi, serta arah gerak Kabinet Arunika Cakrawala. Perencanaan mencakup penyusunan konsep, tujuan, sasaran, indikator keberhasilan, kebutuhan sumber daya, dan timeline pelaksanaan. Setiap bidang bertanggung jawab memastikan kesiapan program melalui koordinasi yang matang serta pembagian tugas yang jelas. Dalam pelaksanaannya, program kerja diharapkan berjalan secara efektif, adaptif, dan berorientasi pada kebermanfaatan.'
        },
        pengawasan: {
            judul: '04. PENGAWASAN DAN PEMANTAUAN KINERJA',
            isi: 'Pengawasan dilakukan secara berkala oleh pimpinan organisasi bersama pihak yang memiliki tanggung jawab terhadap bidang dan tim terkait. Pemantauan mencakup perkembangan program kerja, ketercapaian target, kedisiplinan, serta kondisi sumber daya manusia di setiap bidang. Melalui fungsi pengawasan dan penjaminan mutu organisasi, setiap kendala diharapkan dapat diidentifikasi lebih awal dan ditindaklanjuti melalui pendampingan maupun evaluasi agar keberjalanan organisasi tetap optimal.'
        },
        evaluasi: {
            judul: '05. EVALUASI DAN TINDAK LANJUT',
            isi: 'Evaluasi dilaksanakan secara berkala pada tingkat bidang maupun kepengurusan secara keseluruhan untuk meninjau efektivitas sistem kerja, kinerja pengurus, koordinasi, serta ketercapaian program kerja. Setiap proses evaluasi perlu menghasilkan catatan dan rekomendasi yang disertai tindak lanjut secara jelas. Hasil evaluasi juga menjadi bahan pertimbangan dalam menentukan kebijakan dan perbaikan organisasi agar setiap permasalahan tidak berulang serta kualitas kepengurusan dapat terus meningkat.'
        },
        dokumentasi: {
            judul: '06. DOKUMENTASI DAN TRANSFER LEARNING',
            isi: 'Setiap bidang dan tim bertanggung jawab melakukan dokumentasi terhadap proses kerja, pelaksanaan program, administrasi, serta hasil evaluasi selama satu periode kepengurusan. Seluruh dokumentasi dikelola secara sistematis melalui penyimpanan bersama yang dapat diakses oleh pihak terkait. Selain itu, transfer learning dilakukan melalui proses berbagi pengetahuan, pengalaman, dan evaluasi antargenerasi kepengurusan guna menjaga keberlanjutan organisasi serta mempermudah proses regenerasi.'
        },
        kolaborasi: {
            judul: '07. PENGUATAN KOLABORASI DAN BUDAYA ORGANISASI',
            isi: 'Hubungan antaranggota dibangun melalui komunikasi yang terbuka, sikap saling menghargai, dan kepedulian terhadap satu sama lain. Penguatan kolaborasi dilakukan tidak hanya dalam lingkup internal bidang, tetapi juga melalui interaksi dan kerja sama lintas bidang serta pihak eksternal. Budaya kekeluargaan diharapkan berjalan beriringan dengan profesionalitas, kedisiplinan, dan tanggung jawab sehingga tercipta lingkungan organisasi yang inklusif, harmonis, dan produktif.'
        }
    };

    const skSlots = document.querySelectorAll('.sk-slot');
    skSlots.forEach(slot => {
        slot.addEventListener('click', () => {
            skSlots.forEach(s => s.classList.remove('active'));
            slot.classList.add('active');

            const key = slot.dataset.sk;
            const item = sistemKerjaData[key];
            if (item) {
                openModal(item.judul, `<p>${item.isi}</p>`);
            }
        });
    });

    // misi
    const misiData = [
        {
            title: 'PENJABARAN MISI INTERNAL',
            body: 'Membangun internal organisasi yang solid melalui komunikasi dua arah yang terbuka dan efektif antaranggota maupun antarbidang, memperkuat koordinasi melalui mekanisme kerja yang terstruktur dan evaluasi secara berkala, serta menumbuhkan rasa kekeluargaan melalui lingkungan organisasi yang suportif dan saling menghargai. Selain itu, mendorong peningkatan profesionalitas dan integritas anggota dengan memperjelas tanggung jawab, membangun kedisiplinan, serta menciptakan budaya kerja yang transparan dan bertanggung jawab demi keberlangsungan organisasi.'
        },
        {
            title: 'PENJABARAN MISI INKLUSIF & ASPIRATIF',
            body: 'Menciptakan lingkungan organisasi yang terbuka dan inklusif dengan memberikan kesempatan yang setara bagi seluruh mahasiswa Statistika untuk berpartisipasi dalam kegiatan maupun proses pengembangan organisasi, mengoptimalkan sarana penyampaian aspirasi yang mudah diakses dan responsif, serta membangun komunikasi yang berkelanjutan melalui ruang dialog dan diskusi bersama mahasiswa lintas angkatan. Selain itu, meningkatkan kualitas pelayanan dan advokasi mahasiswa dengan mengupayakan tindak lanjut terhadap setiap aspirasi yang disampaikan secara transparan dan bertanggung jawab agar Himasta mampu menjadi wadah yang benar-benar hadir dan memberikan kebermanfaatan bagi seluruh mahasiswa Statistika.'
        },
        {
            title: 'PENJABARAN MISI PROGRAM INOVATIF',
            body: 'Mendorong pengembangan program kerja yang relevan dengan kebutuhan mahasiswa Statistika melalui inovasi kegiatan di bidang akademik, keilmuan, minat dan bakat, serta pengembangan kompetensi diri, mengoptimalkan kolaborasi antarbidang dalam menciptakan program yang saling terintegrasi dan memberikan dampak lebih luas, serta membangun kemitraan dengan pihak internal maupun eksternal untuk memperluas ruang pengembangan mahasiswa. Selain itu, melakukan evaluasi secara berkala terhadap pelaksanaan program kerja dengan memperhatikan masukan dan kebutuhan mahasiswa, serta memperkuat dokumentasi dan transfer pengetahuan antarkepengurusan guna menjaga keberlanjutan program dan mendorong Himasta untuk terus berkembang secara progresif.'
        }
    ];

    document.querySelectorAll('.btn-misi-detail').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idx = parseInt(e.target.dataset.misi, 10);
            if (misiData[idx]) {
                openModal(misiData[idx].title, `<p>${misiData[idx].body}</p>`);
            }
        });
    });

    // visi misi
    const misiStages = [
        {
            name: 'MISI 01',
            summary: 'Membangun internal Himasta yang solid, harmonis, dan profesional melalui komunikasi terbuka, koordinasi efektif, serta pengembangan dan pendampingan anggota.',
            penjabaran: 'Membangun internal organisasi yang solid melalui komunikasi dua arah yang terbuka dan efektif antaranggota maupun antarbidang, memperkuat koordinasi melalui mekanisme kerja yang terstruktur dan evaluasi secara berkala, serta menumbuhkan rasa kekeluargaan melalui lingkungan organisasi yang suportif dan saling menghargai. Selain itu, mendorong peningkatan profesionalitas dan integritas anggota dengan memperjelas tanggung jawab, membangun kedisiplinan, serta menciptakan budaya kerja yang transparan dan bertanggung jawab demi keberlangsungan organisasi.'
        },
        {
            name: 'MISI 02',
            summary: 'Mewujudkan Himasta yang inklusif, aspiratif, dan responsif dengan membuka ruang partisipasi serta mengawal tindak lanjut kebutuhan seluruh mahasiswa Statistika.',
            penjabaran: 'Menciptakan lingkungan organisasi yang terbuka dan inklusif dengan memberikan kesempatan yang setara bagi seluruh mahasiswa Statistika untuk berpartisipasi dalam kegiatan maupun proses pengembangan organisasi, mengoptimalkan sarana penyampaian aspirasi yang mudah diakses dan responsif, serta membangun komunikasi yang berkelanjutan melalui ruang dialog dan diskusi bersama mahasiswa lintas angkatan. Selain itu, meningkatkan kualitas pelayanan dan advokasi mahasiswa dengan mengupayakan tindak lanjut terhadap setiap aspirasi yang disampaikan secara transparan dan bertanggung jawab agar Himasta mampu menjadi wadah yang benar-benar hadir dan memberikan kebermanfaatan bagi seluruh mahasiswa Statistika.'
        },
        {
            name: 'MISI 03',
            summary: 'Mengembangkan program kerja yang inovatif, adaptif, dan berkelanjutan berdasarkan kebutuhan mahasiswa serta evaluasi organisasi demi menciptakan kebermanfaatan yang nyata.',
            penjabaran: 'Mendorong pengembangan program kerja yang relevan dengan kebutuhan mahasiswa Statistika melalui inovasi kegiatan di bidang akademik, keilmuan, minat dan bakat, serta pengembangan kompetensi diri, mengoptimalkan kolaborasi antarbidang dalam menciptakan program yang saling terintegrasi dan memberikan dampak lebih luas, serta membangun kemitraan dengan pihak internal maupun eksternal untuk memperluas ruang pengembangan mahasiswa. Selain itu, melakukan evaluasi secara berkala terhadap pelaksanaan program kerja dengan memperhatikan masukan dan kebutuhan mahasiswa, serta memperkuat dokumentasi dan transfer pengetahuan antarkepengurusan guna menjaga keberlanjutan program dan mendorong Himasta untuk terus berkembang secara progresif.'
        }
    ];

    let progIndex = 0;
    const progTier = document.getElementById('progTier');
    const progName = document.getElementById('progName');
    const progSummary = document.getElementById('progSummary');
    const prevProgBtn = document.getElementById('prevProg');
    const nextProgBtn = document.getElementById('nextProg');
    const openMisiDetailBtn = document.getElementById('openMisiDetail');

    function updateConsole(idx) {
        const clampedIdx = Math.max(0, Math.min(idx, misiStages.length - 1));
        const m = misiStages[clampedIdx];
        if (!m || !progTier) return;

        progIndex = clampedIdx;
        progTier.textContent = m.tier;
        progName.textContent = m.name;
        progSummary.textContent = m.summary;
    }

    updateConsole(0);

    if (prevProgBtn) {
        prevProgBtn.addEventListener('click', () => {
            if (progIndex > 0) {
                updateConsole(progIndex - 1);
            }
        });
    }

    if (nextProgBtn) {
        nextProgBtn.addEventListener('click', () => {
            if (progIndex < misiStages.length - 1) {
                updateConsole(progIndex + 1);
            }
        });
    }

    if (openMisiDetailBtn) {
        openMisiDetailBtn.addEventListener('click', () => {
            const cur = misiStages[progIndex];
            openModal(`PENJABARAN ${cur.name}`, `<p>${cur.penjabaran}</p>`);
        });
    }

    // modal dialog
    const modal = document.getElementById('retroModal');
    const modalHeading = document.getElementById('modalHeading');
    const modalContent = document.getElementById('modalContent');
    const closeModalBtn = document.getElementById('closeModal');
    const openSistemKerjaBtn = document.getElementById('openSistemKerjaBtn');
    if (openSistemKerjaBtn) {
        openSistemKerjaBtn.addEventListener('click', () => {
            openModal(
                'SISTEM KERJA KABINET',
                `<p>Sistem kerja Kabinet Arunika Cakrawala disusun sebagai pedoman dalam menjalankan roda organisasi agar setiap elemen kepengurusan mampu bergerak secara terarah, kolaboratif, dan berkelanjutan. Sistem kerja ini berorientasi pada penguatan tata kelola organisasi, peningkatan kualitas sumber daya manusia, serta optimalisasi kebermanfaatan Himasta bagi mahasiswa Statistika. Dalam pelaksanaannya, sistem kerja Kabinet Arunika Cakrawala mencakup beberapa aspek berikut:</p>
                 <ol class="modal-ol">
                    <li>
                        <strong>Koordinasi dan Komunikasi Organisasi</strong><br>
                        Koordinasi dilaksanakan secara terstruktur dan berjenjang sesuai dengan fungsi serta tanggung jawab masing-masing elemen organisasi, mulai dari Ketua Himpunan, Wakil Ketua, BPH, hingga bidang dan tim. Setiap bidang diharapkan membangun komunikasi internal yang terbuka serta memperkuat koordinasi lintas bidang untuk menciptakan keselarasan dalam menjalankan tugas dan program kerja. Selain itu, setiap pengurus diberikan ruang untuk menyampaikan aspirasi, perkembangan, maupun kendala agar tercipta lingkungan organisasi yang komunikatif dan responsif.
                    </li>
                    <li>
                        <strong>Pembagian Tugas dan Tanggung Jawab</strong><br>
                        Setiap pengurus menjalankan tugas dan tanggung jawab sesuai dengan posisi, fungsi, serta kapasitas yang dimiliki. Pembagian kerja dilakukan secara proporsional dengan memperhatikan pemerataan beban kerja agar tidak terjadi ketimpangan tanggung jawab antaranggota. Setiap pengurus diharapkan memiliki inisiatif, komitmen, dan rasa kepemilikan terhadap amanah yang diberikan, sehingga keberjalanan organisasi tidak hanya bergantung pada instruksi pimpinan, tetapi juga didukung oleh kesadaran dan tanggung jawab setiap individu.
                    </li>
                    <li>
                        <strong>Perencanaan dan Pelaksanaan Program Kerja</strong><br>
                        Setiap program kerja disusun berdasarkan kebutuhan mahasiswa, tujuan organisasi, serta arah gerak Kabinet Arunika Cakrawala. Perencanaan mencakup penyusunan konsep, tujuan, sasaran, indikator keberhasilan, kebutuhan sumber daya, dan timeline pelaksanaan. Setiap bidang bertanggung jawab memastikan kesiapan program melalui koordinasi yang matang serta pembagian tugas yang jelas. Dalam pelaksanaannya, program kerja diharapkan berjalan secara efektif, adaptif, dan berorientasi pada kebermanfaatan.
                    </li>
                    <li>
                        <strong>Pengawasan dan Pemantauan Kinerja</strong><br>
                        Pengawasan dilakukan secara berkala oleh pimpinan organisasi bersama pihak yang memiliki tanggung jawab terhadap bidang dan tim terkait. Pemantauan mencakup perkembangan program kerja, ketercapaian target, kedisiplinan, serta kondisi sumber daya manusia di setiap bidang. Melalui fungsi pengawasan dan penjaminan mutu organisasi, setiap kendala diharapkan dapat diidentifikasi lebih awal dan ditindaklanjuti melalui pendampingan maupun evaluasi agar keberjalanan organisasi tetap optimal.
                    </li>
                    <li>
                        <strong>Evaluasi dan Tindak Lanjut</strong><br>
                        Evaluasi dilaksanakan secara berkala pada tingkat bidang maupun kepengurusan secara keseluruhan untuk meninjau efektivitas sistem kerja, kinerja pengurus, koordinasi, serta ketercapaian program kerja. Setiap proses evaluasi perlu menghasilkan catatan dan rekomendasi yang disertai tindak lanjut secara jelas. Hasil evaluasi juga menjadi bahan pertimbangan dalam menentukan kebijakan dan perbaikan organisasi agar setiap permasalahan tidak berulang serta kualitas kepengurusan dapat terus meningkat.
                    </li>
                    <li>
                        <strong>Dokumentasi dan Transfer Learning</strong><br>
                        Setiap bidang dan tim bertanggung jawab melakukan dokumentasi terhadap proses kerja, pelaksanaan program, administrasi, serta hasil evaluasi selama satu periode kepengurusan. Seluruh dokumentasi dikelola secara sistematis melalui penyimpanan bersama yang dapat diakses oleh pihak terkait. Selain itu, transfer learning dilakukan melalui proses berbagi pengetahuan, pengalaman, dan evaluasi antargenerasi kepengurusan guna menjaga keberlanjutan organisasi serta mempermudah proses regenerasi.
                    </li>
                    <li>
                        <strong>Penguatan Kolaborasi dan Budaya Organisasi</strong><br>
                        Hubungan antaranggota dibangun melalui komunikasi yang terbuka, sikap saling menghargai, dan kepedulian terhadap satu sama lain. Penguatan kolaborasi dilakukan tidak hanya dalam lingkup internal bidang, tetapi juga melalui interaksi dan kerja sama lintas bidang serta pihak eksternal. Budaya kekeluargaan diharapkan berjalan beriringan dengan profesionalitas, kedisiplinan, dan tanggung jawab sehingga tercipta lingkungan organisasi yang inklusif, harmonis, dan produktif.
                    </li>
                 </ol>
                 <p>Melalui sistem kerja tersebut, Kabinet Arunika Cakrawala diharapkan mampu membangun tata kelola organisasi yang terstruktur, responsif, dan berkelanjutan. Setiap elemen kepengurusan diharapkan memiliki kesadaran untuk menjalankan tanggung jawab, mengembangkan potensi, serta membangun kolaborasi dalam mewujudkan Himasta yang tidak hanya kuat secara internal, tetapi juga mampu memberikan kebermanfaatan nyata bagi mahasiswa Statistika.</p>`
            );
        });
    }

    function openModal(title, html) {
        if (!modal) return;
        modalHeading.textContent = title;
        modalContent.innerHTML = html;
        modal.classList.add('active');
    }

    function closeModal() {
        if (!modal) return;
        modal.classList.remove('active');
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    // cita dan asa
    const openCitaBtn = document.getElementById('openCitaBtn');
    if (openCitaBtn) {
        openCitaBtn.addEventListener('click', () => {
            openModal(
                'CITA & ASA',
                `<p>Himasta merupakan ruang bagi mahasiswa Statistika untuk bertumbuh, berproses, dan menciptakan kebermanfaatan bersama. Berbagai pencapaian dan nilai kekeluargaan yang telah dibangun menjadi fondasi berharga bagi perjalanan organisasi ini. Namun, masih terdapat ruang untuk berkembang, baik dalam penguatan komunikasi, kolaborasi, pemerataan kesempatan, maupun inovasi yang mampu menjawab kebutuhan mahasiswa Statistika.</p>
                 <p>Kami percaya bahwa setiap tantangan merupakan kesempatan untuk berbenah dan bertumbuh. <strong>Arunika Cakrawala</strong> hadir sebagai representasi semangat awal yang membawa harapan untuk melangkah lebih jauh. Arunika melambangkan cahaya fajar sebagai simbol permulaan dan optimisme, sementara Cakrawala menggambarkan luasnya kesempatan untuk berkembang dan menatap masa depan.</p>
                 <p>Cita kami adalah mewujudkan Himasta sebagai organisasi yang inklusif, kolaboratif, dan progresif dalam mengembangkan potensi mahasiswa Statistika serta menciptakan kebermanfaatan yang berkelanjutan. Asa kami adalah membangun organisasi yang solid, membuka ruang bagi setiap gagasan, memperkuat sinergi, dan menghadirkan perubahan nyata yang dapat dirasakan hingga generasi berikutnya.</p>
                 <p>Kami percaya bahwa Himasta bukan tentang siapa yang menjadi cahaya paling terang, melainkan bagaimana setiap individu dapat saling menguatkan dan menerangi ruang yang lebih luas. Sebab, perubahan yang bermakna tidak dibangun oleh satu orang, tetapi oleh kita yang memilih untuk bergerak dan bertumbuh bersama.</p>
                 <p><strong>Arunika Cakrawala: Bertumbuh Bersama, Menyinari Sesama.</strong></p>`
            );
        });
    }

    // modal aspirasi
    const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzVaNwrNJiZaENfXuV6mUJyg8lxt8pHKPw2nMjLBcszK94uOqR7Z3JXBlwdYLDf_UEvrg/exec';
    const openAspirasiModalBtn = document.getElementById('openAspirasiModal');

    if (openAspirasiModalBtn) {
        openAspirasiModalBtn.addEventListener('click', () => {
            openModal(
                'ASPIRASI UNTUK HIMASTA 2027',
                `<form id="rpgAspirasiForm">
                    <label>NAMA / ANGKATAN (OPSIONAL):</label>
                    <input type="text" class="retro-input" placeholder="Misal: Faris 2025">
                    <label>PESAN / IDE / ASPIRASI:</label>
                    <textarea class="retro-textarea" rows="4" required placeholder="Ketik aspirasimu untuk Himasta 2027"></textarea>
                    <button type="submit" class="pixel-btn btn-gold btn-full">KIRIM ASPIRASI</button>
                </form>`
            );

            const form = document.getElementById('rpgAspirasiForm');
            if (form) {
                form.addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const nama = form.querySelector('input').value.trim() || 'Anonim';
                    const aspirasi = form.querySelector('textarea').value.trim();
                    const submitBtn = form.querySelector('button[type="submit"]');

                    if (!aspirasi) return;

                    submitBtn.textContent = 'MENGIRIM...';
                    submitBtn.disabled = true;

                    try {
                        await fetch(SCRIPT_URL, {
                            method: 'POST',
                            mode: 'no-cors',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ nama, aspirasi })
                        });
                        modalContent.innerHTML = `<p><strong>TERIMA KASIH, YA!</strong><br>Aspirasimu berhasil disimpan ke dalam catatan Arunika Cakrawala. Terima kasih telah ikut menyinari sesama!</p>`;
                    } catch (err) {
                        submitBtn.textContent = 'KIRIM ASPIRASI';
                        submitBtn.disabled = false;
                        alert('Gagal mengirim aspirasi, silakan coba lagi.');
                    }
                });
            }
        });
    }

    // filter kategori halaman PROKER
    const prokerFilterBtns = document.querySelectorAll('#prokerFilter .pixel-btn');
    const prokerCards = document.querySelectorAll('#prokerGrid .proker-card');

    prokerFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            prokerFilterBtns.forEach(b => {
                b.classList.remove('active', 'btn-gold');
                b.classList.add('btn-cream');
            });
            btn.classList.add('active', 'btn-gold');
            btn.classList.remove('btn-cream');

            const cat = btn.dataset.cat;
            prokerCards.forEach(card => {
                if (cat === 'all' || card.dataset.cat === cat) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
});