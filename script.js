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

    // budaya organisasi
    const budayaData = {
        keterbukaan: {
            title: 'KETERBUKAAN DAN KOMUNIKASI',
            desc: 'Budaya keterbukaan dan komunikasi menekankan pentingnya membangun hubungan organisasi yang dilandasi oleh kejujuran, kepercayaan, dan komunikasi dua arah. Budaya ini diwujudkan melalui keterbukaan dalam menyampaikan informasi, memberikan pendapat, menyampaikan kendala, serta menerima kritik dan saran dari seluruh elemen organisasi. Setiap anggota diharapkan memiliki ruang untuk menyampaikan pemikirannya tanpa merasa takut dihakimi. Dengan membangun budaya keterbukaan dan komunikasi, Himasta diharapkan mampu meminimalkan kesalahpahaman, memperkuat koordinasi, serta menciptakan lingkungan organisasi yang sehat dan transparan.'
        },
        kekeluargaan: {
            title: 'KEKELUARGAAN DAN SALING MERANGKUL',
            desc: 'Budaya kekeluargaan dan saling merangkul menekankan pentingnya menciptakan hubungan antaranggota yang harmonis, saling peduli, dan dilandasi rasa memiliki terhadap organisasi. Budaya ini diwujudkan melalui sikap saling mengenal, menghargai, mendukung, serta memberikan perhatian terhadap kondisi dan kebutuhan sesama anggota, baik dalam lingkup bidang maupun lintas bidang. Setiap pengurus diharapkan tidak hanya hadir untuk menjalankan tanggung jawab organisasi, tetapi juga mampu menjadi bagian dari lingkungan yang memberikan rasa nyaman dan dukungan. Dengan menerapkan budaya ini, Himasta diharapkan mampu membangun ikatan emosional yang kuat sehingga setiap anggota merasa dihargai, dilibatkan, dan menjadi bagian penting dari organisasi.'
        },
        profesionalitas: {
            title: 'PROFESIONALITAS DAN TANGGUNG JAWAB',
            desc: 'Budaya profesionalitas dan tanggung jawab menekankan pentingnya kesungguhan setiap anggota dalam menjalankan amanah dan peran yang diberikan. Budaya ini diwujudkan melalui kedisiplinan dalam memenuhi tanggung jawab, ketepatan waktu, komitmen terhadap kesepakatan, serta kemampuan untuk menyelesaikan tugas sesuai dengan standar yang telah ditetapkan. Setiap anggota juga diharapkan mampu memahami batas tanggung jawabnya, menjaga etika dalam berorganisasi, dan berani mempertanggungjawabkan setiap keputusan maupun pekerjaan yang dilakukan. Dengan menerapkan budaya profesionalitas dan tanggung jawab, Himasta diharapkan mampu menciptakan sistem kerja yang terarah, efektif, dan dapat dipercaya.'
        },
        evaluatif: {
            title: 'EVALUATIF DAN ADAPTIF',
            desc: 'Budaya evaluatif dan adaptif menekankan pentingnya menjadikan setiap proses dan pengalaman organisasi sebagai bahan pembelajaran untuk melakukan perbaikan. Budaya ini diwujudkan melalui pelaksanaan evaluasi secara berkala, keterbukaan dalam menerima masukan, serta kemampuan untuk menyesuaikan strategi dan cara kerja terhadap perubahan situasi maupun kebutuhan organisasi. Evaluasi tidak hanya berorientasi pada pencarian kesalahan, tetapi juga menjadi ruang untuk menemukan solusi dan meningkatkan kualitas pelaksanaan tugas. Dengan menerapkan budaya evaluatif dan adaptif, Himasta diharapkan mampu terus berkembang, mengantisipasi berbagai tantangan, serta menjaga relevansi organisasi dalam memberikan kebermanfaatan bagi mahasiswa Statistika.'
        }
    };

    const budayaSlots = document.querySelectorAll('#budayaGrid .skill-slot');
    const budayaTitle = document.getElementById('budayaTitle');
    const budayaDesc = document.getElementById('budayaDesc');

    budayaSlots.forEach(slot => {
        slot.addEventListener('click', () => {
            budayaSlots.forEach(s => s.classList.remove('active'));
            slot.classList.add('active');
            const key = slot.dataset.budaya;
            if (budayaData[key] && budayaTitle && budayaDesc) {
                budayaTitle.textContent = budayaData[key].title;
                budayaDesc.textContent = budayaData[key].desc;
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

    // output program: 100 Hari Kerja, Unggulan, Inovasi
    // 4. Console Output Program (Unggulan -> Inovasi -> 100 Hari Kerja)
    const programStages = [
        {
            tier: 'STAGE 1 / 3 • OUTPUT GDO',
            name: 'PROGRAM KERJA UNGGULAN',
            summary: 'Lima program utama pengembangan karier (Career Day), seni modern (ACCENT), kewirausahaan (Entrepreneur Class), pelatihan software statistika (TSS Umum), dan pengabdian masyarakat (SBS).',
            rewards: ['5 PROKER UTAMA', 'DAMPAK LUAS'],
            detail: `
                <ul class="modal-list">
                    <li><strong>Career Day:</strong> Talkshow persiapan dunia kerja untuk membekali wawasan dan keterampilan praktis mahasiswa agar siap dan percaya diri memasuki dunia kerja profesional.</li>
                    <li><strong>ACCENT:</strong> Ajang penyaluran ekspresi dan kreativitas generasi muda melalui seni modern sebagai wadah pengembangan minat dan bakat.</li>
                    <li><strong>Entrepreneur Class:</strong> Program pelatihan dan diskusi kewirausahaan yang memadukan pemahaman teoritis dengan praktik langsung.</li>
                    <li><strong>Training Software Statistika (TSS) Umum:</strong> Pelatihan pengolahan dan analisis data menggunakan perangkat lunak statistika bagi masyarakat luas bersama praktisi atau ahli data.</li>
                    <li><strong>Statistics Back to Society (SBS):</strong> Implementasi Tri Dharma Perguruan Tinggi melalui kegiatan terjun langsung ke tengah masyarakat untuk memberikan manfaat nyata dan menumbuhkan kepedulian sosial.</li>
                </ul>
            `
        },
        {
            tier: 'STAGE 2 / 3 • OUTPUT GDO',
            name: 'PROGRAM KERJA INOVASI',
            summary: 'Himasta Listening Space sebagai pengembangan dari Hi, Himasta! untuk menghadirkan ruang komunikasi dan tindak lanjut aspirasi dua arah yang terbuka dan transparan.',
            rewards: ['LISTENING SPACE', 'ASPIRATIF'],
            detail: `
                <p><strong>Himasta Listening Space</strong> merupakan program inovasi hasil pengembangan (<em>rebranding</em>) dari <em>Hi, Himasta!</em> sebagai ruang komunikasi dan penyerapan aspirasi yang terbuka, inklusif, dan berkelanjutan bagi seluruh mahasiswa Statistika.</p>
                <ul class="modal-list">
                    <li><strong>01. Listening (Mendengarkan):</strong> Mahasiswa menyampaikan aspirasi, kritik, saran, dan keresahan melalui media yang disediakan Himasta.</li>
                    <li><strong>02. Mapping (Pemetaan):</strong> Aspirasi dihimpun dan dikelompokkan berdasarkan isu, urgensi, serta bidang terkait.</li>
                    <li><strong>03. Responding (Menindaklanjuti):</strong> Himasta mengoordinasikan langkah tindak lanjut kepada pihak terkait dan menyampaikan perkembangannya secara transparan kepada mahasiswa.</li>
                </ul>
            `
        },
        {
            tier: 'STAGE 3 / 3 • OUTPUT GDO',
            name: 'PROGRAM 100 HARI KERJA',
            summary: '14 agenda strategis dalam 3 fase (Hari 1–33, Hari 34–66, dan Hari 67–100) untuk konsolidasi fungsionaris, penyusunan SOP & Renstra, Open Recruitment, hingga Raporja dan AMT.',
            rewards: ['14 AGENDA', '3 FASE KERJA'],
            detail: `
                <p><strong>FASE I • HARI 1–33</strong></p>
                <ul class="modal-list">
                    <li><strong>Pembentukan Fungsionaris:</strong> Penetapan struktur pengurus harian, Ketua Bidang, dan Ketua Divisi Himasta 2027 dengan mengintegrasikan arahan kepengurusan sebelumnya.</li>
                    <li><strong>Pembentukan SOP &amp; Rencana Strategis:</strong> Penyusunan SOP dan Renstra bersama Tim Penjamin Mutu Organisasi (PMO) mengacu pada GBHK.</li>
                    <li><strong>Mustamasta:</strong> Forum musyawarah tahunan tertinggi untuk membahas dan menetapkan AD/ART, GBHK, serta arah kebijakan organisasi.</li>
                    <li><strong>Temu Biro:</strong> Forum diskusi evaluasi dan perencanaan keberlangsungan kepengurusan antara Himasta dengan setiap biro (BIOSS, NUANSA, SC-SCSI).</li>
                    <li><strong>Himasta Open House:</strong> Pengenalan Himasta beserta biro-bironya untuk menambah wawasan dan menarik partisipasi mahasiswa baru.</li>
                </ul>
                <p><strong>FASE II • HARI 34–66</strong></p>
                <ul class="modal-list">
                    <li><strong>Open Recruitment Himasta 2027:</strong> Perekrutan pengurus baru untuk posisi Sekretaris 2, Bendahara 2, serta staf pada setiap tim dan bidang.</li>
                    <li><strong>First Gathering Himasta 2027:</strong> Penyambutan pengurus baru untuk mengenal program kerja secara umum sekaligus membangun kedekatan dan kekompakan.</li>
                    <li><strong>Temu Bidang:</strong> Rapat internal masing-masing bidang bersama Ketua Bidang dan Ketua Divisi untuk membahas rancangan dan penanggung jawab program kerja.</li>
                    <li><strong>Sowan Angkatan:</strong> Forum dialog antara pengurus baru dan pengurus sebelumnya guna memperoleh masukan serta mempererat hubungan lintas angkatan.</li>
                    <li><strong>BPH Visit:</strong> Kunjungan Badan Pengurus Harian ke tiap bidang dan tim untuk memaparkan tupoksi BPH, alur keuangan, dan alur komando.</li>
                </ul>
                <p><strong>FASE III • HARI 67–100</strong></p>
                <ul class="modal-list">
                    <li><strong>Raporja Internal:</strong> Pemaparan rencana program kerja selama satu periode oleh Himasta dan biro untuk menerima saran serta masukan sesama pengurus.</li>
                    <li><strong>Raporja Eksternal:</strong> Pemaparan rencana program kerja Himasta dan biro secara terbuka untuk menerima saran serta masukan dari angkatan.</li>
                    <li><strong>Atribut Statistika:</strong> Pembuatan baju pengurus Himasta 2027 yang dirancang sebagai identitas seluruh pengurus.</li>
                    <li><strong>Achievement Motivation Training (AMT):</strong> Pembekalan motivasi, games penyatu persepsi lintas latar belakang, serta pemberian penghargaan pengurus Himasta 2026 berdasarkan penilaian PMO.</li>
                </ul>
            `
        }
    ];

    let progIndex = 0;
    const progTier = document.getElementById('progTier');
    const progName = document.getElementById('progName');
    const progSummary = document.getElementById('progSummary');
    const progRewards = document.getElementById('progRewards');
    const prevProgBtn = document.getElementById('prevProg');
    const nextProgBtn = document.getElementById('nextProg');

    function updateConsole(idx) {
        const clampedIdx = Math.max(0, Math.min(idx, programStages.length - 1));
        const p = programStages[clampedIdx];
        if (!p || !progTier) return;

        progIndex = clampedIdx;
        progTier.textContent = p.tier;
        progName.textContent = p.name;
        progSummary.textContent = p.summary;
        progRewards.innerHTML = p.rewards.map(r => `<span>${r}</span>`).join('');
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
            if (progIndex < programStages.length - 1) {
                updateConsole(progIndex + 1);
            }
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

    // detail output program
    const openProgDetailBtn = document.getElementById('openProgDetail');
    if (openProgDetailBtn) {
        openProgDetailBtn.addEventListener('click', () => {
            const cur = programStages[progIndex];
            openModal(cur.name, `<p>${cur.detail}</p>`);
        });
    }

    // modal analisis SWOT
    const openSwotModalBtn = document.getElementById('openSwotModal');
    if (openSwotModalBtn) {
        openSwotModalBtn.addEventListener('click', () => {
            openModal(
                'ANALISIS SWOT (IFAS & EFAS)',
                `<p>Evaluasi strategis meliputi <strong>Strengths, Weaknesses, Opportunities, dan Threats</strong> pada Himasta Undip.</p>
                 <p><strong>Bobot Kepentingan (1–5):</strong><br>
                 [1] Tidak Penting • [2] Kurang Penting • [3] Cukup Penting • [4] Penting • [5] Sangat Penting</p>
                 <p><strong>Tingkat Pengaruh Faktor (1–4):</strong><br>
                 [1] Berpengaruh Internal • [2] Sangat Berpengaruh Internal • [3] Internal & Eksternal • [4] Sangat Berpengaruh Internal & Eksternal</p>`
            );
        });
    }

    // modal aspirasi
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
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    modalContent.innerHTML = `<p><strong>TERIMA KASIH, YA!</strong><br>Aspirasimu berhasil disimpan ke dalam catatan Arunika Cakrawala. Terima kasih telah ikut menyinari sesama!</p>`;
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