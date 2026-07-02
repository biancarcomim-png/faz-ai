/**
 * ════════════════════════════════════════════════════════════════
 * SCRIPT.JS — Faz Aí — Sistema Operacional SPA Completo
 * Acréscimos: Monitor de Gráficos Cibernéticos e Contadores de Dados
 * ════════════════════════════════════════════════════════════════
 */

class FazAiApp {
    constructor() {
        this.profissionais = [
            {
                id: "pro-1",
                nome: "Mariana Costa",
                idade: 29,
                genero: "Mulher",
                profissao: "informática",
                descricao: "Especialista em segurança de redes domésticas, remoção de vírus e blindagem de home-office.",
                estrelas: 5,
                foto: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150"
            },
            {
                id: "pro-2",
                nome: "Roberto Alencar",
                idade: 42,
                genero: "Homem",
                profissao: "elétrica",
                descricao: "Eletricista residencial sênior. Especializado em quadros de distribuição e proteção de surtos.",
                estrelas: 5,
                foto: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150"
            },
            {
                id: "pro-3",
                nome: "Ana Silva",
                idade: 31,
                genero: "Mulher",
                profissao: "elétrica",
                descricao: "Técnica em eletrotécnica predial, manutenção corretiva segura e projetos de iluminação inteligente.",
                estrelas: 5,
                foto: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150"
            },
            {
                id: "pro-4",
                nome: "Cláudio Ramos",
                idade: 35,
                genero: "Homem",
                profissao: "hidráulica",
                descricao: "Técnico encanador especialista em localização eletrônica de vazamentos com geofone.",
                estrelas: 5,
                foto: "https://images.unsplash.com/photo-1624561172888-ac93c696e10c?w=150"
            }
        ];

        this.agendaClientes = [];
        this.agendaProfissionais = [];
        this.favoritos = [];
        
        this.currentCategory = "";
        this.currentGenderFilter = "Todos";
        this.currentInteractiveRating = 5; 
        this.currentUser = null;
        this.currentRole = null;
        this.selectedProForService = null;
    }

    init() {
        this.hideLoader();
        this.renderAutoRecomendados();
    }

    // MODIFICAÇÃO: Gatilho JS para animar gráficos e contadores ao entrar nas telas de cadastro
    navigate(viewId) {
        document.querySelectorAll(".app-view").forEach(view => view.classList.add("hidden"));
        const targetView = document.getElementById(`view-${viewId}`);
        if (targetView) {
            targetView.classList.remove("hidden");
            window.scrollTo({ top: 0, behavior: 'smooth' });

            // Se for tela de cadastro, inicializa os elementos visuais tecnológicos
            if (viewId === 'cadastro-cliente' || viewId === 'cadastro-profissional') {
                this.triggerTechGraphicsAnimation(targetView);
            }
        } else {
            this.showToast("Erro nas rotas internas de navegação.", "error");
        }
    }

    // INTERATIVIDADE JS: Faz as barras crescerem e os números mudarem dinamicamente
    triggerTechGraphicsAnimation(viewElement) {
        // 1. Animar as barras de carregamento de dados
        setTimeout(() => {
            const fillResolution = viewElement.querySelector(".fill-resolution");
            const fillTime = viewElement.querySelector(".fill-time");
            const fillRevenue = viewElement.querySelector(".fill-revenue");
            const fillLoyalty = viewElement.querySelector(".fill-loyalty");

            if (fillResolution) fillResolution.style.width = "98%";
            if (fillTime) fillTime.style.width = "85%";
            if (fillRevenue) fillRevenue.style.width = "45%";
            if (fillLoyalty) fillLoyalty.style.width = "92%";
        }, 200);

        // 2. Efeito de contagem progressiva nos números do gráfico
        const counters = viewElement.querySelectorAll(".counter-num");
        counters.forEach(counter => {
            counter.innerText = "0";
            const target = parseInt(counter.getAttribute("data-target"));
            let current = 0;
            const increment = target / 30; // Controla a velocidade do efeito
            
            const updateCount = () => {
                current += increment;
                if (current < target) {
                    counter.innerText = Math.ceil(current);
                    setTimeout(updateCount, 25);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    }

    hideLoader() {
        const loader = document.getElementById("page-loader");
        if (loader) {
            setTimeout(() => {
                loader.style.opacity = "0";
                setTimeout(() => loader.style.display = "none", 500);
            }, 800);
        }
    }

    togglePasswordVisibility(inputId, btn) {
        const input = document.getElementById(inputId);
        const icon = btn.querySelector("i");
        if (input.type === "password") {
            input.type = "text";
            icon.className = "fa-solid fa-eye-slash";
        } else {
            input.type = "password";
            icon.className = "fa-solid fa-eye";
        }
    }

    toggleMobileMenu() {
        const menu = document.getElementById("mobileMenu");
        const overlay = document.getElementById("mobileOverlay");
        menu.classList.toggle("active");
        overlay.classList.toggle("active");
    }

    showToast(message, type = "info") {
        const container = document.getElementById("toast-container");
        const toast = document.createElement("div");
        toast.className = `toast toast--${type}`;
        let icon = '<i class="fa-solid fa-shield-halved"></i>';
        if (type === "success") icon = '<i class="fa-solid fa-circle-check"></i>';
        if (type === "error") icon = '<i class="fa-solid fa-triangle-exclamation"></i>';
        
        toast.innerHTML = `${icon} <span>${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = "0";
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }

    triggerFileUploaded(chipId) {
        const chip = document.getElementById(chipId);
        if (chip) {
            chip.style.display = "inline-flex";
            this.showToast("Documento auditado e encriptado com sucesso.", "success");
        }
    }

    startFacialRecognition() {
        const status = document.getElementById("facial-status");
        const line = document.getElementById("facial-scan-line");
        const btn = document.getElementById("btn-scan-facial");
        const hiddenInput = document.getElementById("facial-verified");

        btn.disabled = true;
        status.innerHTML = "<span><i class='fa-solid fa-spinner fa-spin'></i> Inicializando câmera...</span>";
        line.classList.remove("hidden");

        setTimeout(() => {
            status.innerHTML = "<span><i class='fa-solid fa-face-viewfinder'></i> Cruzando vetores civis (3D)...</span>";
            setTimeout(() => {
                status.innerHTML = "<span style='color:var(--success);'><i class='fa-solid fa-circle-check'></i> Biometria Confirmada!</span>";
                line.classList.add("hidden");
                hiddenInput.value = "true";
                this.showToast("Biometria facial validada com sucesso.", "success");
            }, 2000);
        }, 1500);
    }

    nextProStep(stepNumber) {
        if (stepNumber === 2) {
            const nome = document.getElementById("cad-pro-nome").value;
            const cpf = document.getElementById("cad-pro-cpf").value;
            if (!nome || !cpf) { return this.showToast("Preencha os campos de identificação obrigatórios.", "error"); }
        }
        if (stepNumber === 4) {
            const doc = document.getElementById("file-doc").files.length;
            const criminalFiles = document.getElementById("file-criminal").files.length;
            if (!doc || !criminalFiles) { return this.showToast("Anexar o Documento e a Ficha Criminal é mandatório.", "error"); }
        }

        document.querySelectorAll(".pro-step-panel").forEach(panel => panel.classList.add("hidden"));
        document.getElementById(`panel-pro-step-${stepNumber}`).classList.remove("hidden");

        document.querySelectorAll(".stepper__item").forEach((item, idx) => {
            item.classList.remove("active", "done");
            if (idx + 1 < stepNumber) item.classList.add("done");
            else if (idx + 1 === stepNumber) item.classList.add("active");
        });
    }

    handleLogin(e, role) {
        e.preventDefault();
        const userInput = role === 'cliente' ? document.getElementById("login-cli-user").value : document.getElementById("login-pro-user").value;
        if (!userInput) return;

        this.currentUser = { nome: role === 'cliente' ? "Carlos Medeiros" : "Especialista Verificado", user: userInput };
        this.currentRole = role;

        document.getElementById("nav-auth-buttons").classList.add("hidden");
        document.getElementById("nav-user-profile").classList.remove("hidden");
        document.getElementById("nav-username").innerText = this.currentUser.nome;

        if (role === 'cliente') {
            this.navigate('dashboard-cliente');
        } else {
            document.getElementById("btn-workspace-back").setAttribute("onclick", "app.navigate('dashboard-profissional')");
            this.navigate('dashboard-profissional');
            this.loadProDashboardUI();
        }
    }

    handleCadastroCliente(e) {
        e.preventDefault();
        this.currentUser = { nome: document.getElementById("cad-cli-nome").value };
        this.currentRole = 'cliente';
        document.getElementById("nav-auth-buttons").classList.add("hidden");
        document.getElementById("nav-user-profile").classList.remove("hidden");
        document.getElementById("nav-username").innerText = this.currentUser.nome;
        this.navigate('dashboard-cliente');
    }

    handleCadastroProfissional(e) {
        if(e) e.preventDefault();
        if (document.getElementById("facial-verified").value !== "true") {
            return this.showToast("Bloqueio Antifraude: Efetue o escaneamento facial biométrico.", "error");
        }

        const novoPro = {
            id: `pro-${Date.now()}`,
            nome: document.getElementById("cad-pro-nome").value,
            idade: parseInt(document.getElementById("cad-pro-idade").value),
            genero: document.getElementById("cad-pro-genero").value,
            profissao: document.getElementById("cad-pro-especialidade").value,
            descricao: document.getElementById("cad-pro-desc").value,
            estrelas: 5,
            foto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
        };

        this.profissionais.unshift(novoPro);
        this.currentUser = { nome: novoPro.nome };
        this.currentRole = 'profissional';

        document.getElementById("nav-auth-buttons").classList.add("hidden");
        document.getElementById("nav-user-profile").classList.remove("hidden");
        document.getElementById("nav-username").innerText = this.currentUser.nome;
        document.getElementById("btn-workspace-back").setAttribute("onclick", "app.navigate('dashboard-profissional')");

        this.showToast("Dossiê aprovado com sucesso!", "success");
        this.navigate('dashboard-profissional');
        this.loadProDashboardUI();
    }

    renderAutoRecomendados() {
        const container = document.getElementById("container-auto-recomendados");
        if (!container) return;
        container.innerHTML = "";
        this.profissionais.forEach(pro => {
            container.innerHTML += `
                <div class="card-light" style="padding: var(--sp-4); display:flex; gap: var(--sp-4); align-items: center; border-left: 5px solid var(--accent);">
                    <img src="${pro.foto}" class="avatar avatar--md" alt="${pro.nome}">
                    <div style="flex: 1;">
                        <h4 style="margin:0; color:var(--texto-escuro);">${pro.nome}</h4>
                        <p style="margin:0; font-size:11px; text-transform:uppercase; color:var(--accent); font-weight:700;">${pro.profissao}</p>
                    </div>
                    <button class="btn btn--primary btn--sm" onclick="app.openHiringProcess('${pro.id}')">Contratar</button>
                </div>`;
        });
    }

    filterProfessionalsByCategory(categoria) {
        this.currentCategory = categoria.toLowerCase();
        this.currentGenderFilter = "Todos";
        document.getElementById("label-categoria-selecionada").innerText = categoria.toUpperCase();
        
        this.updateGenderFilterButtonsUI();
        this.renderFilteredList();
        this.navigate('lista-profissionais');
    }

    filterProfessionalsByGender(genero) {
        this.currentGenderFilter = genero;
        this.updateGenderFilterButtonsUI();
        this.renderFilteredList();
    }

    updateGenderFilterButtonsUI() {
        document.querySelectorAll(".filter-gender-btn").forEach(btn => {
            btn.className = "btn btn--ghost btn--sm filter-gender-btn";
        });
        const activeId = `gender-btn-${this.currentGenderFilter.toLowerCase()}`;
        const activeBtn = document.getElementById(activeId);
        if (activeBtn) activeBtn.className = "btn btn--primary btn--sm filter-gender-btn";
    }

    renderFilteredList() {
        const grid = document.getElementById("grid-profissionais-filtrados");
        if (!grid) return;

        let filtrados = this.profissionais.filter(p => p.profissao === this.currentCategory);
        if (this.currentGenderFilter !== "Todos") {
            filtrados = filtrados.filter(p => p.genero === this.currentGenderFilter);
        }

        grid.innerHTML = "";

        if (filtrados.length === 0) {
            grid.innerHTML = `<p style="color:var(--texto-muted); text-align:center; grid-column:1/-1; padding:var(--sp-8);">Nenhum especialista do gênero [${this.currentGenderFilter}] nesta categoria.</p>`;
            return;
        }

        filtrados.forEach(pro => {
            const isFav = this.favoritos.includes(pro.id);
            const favIcon = isFav ? "fa-solid fa-heart" : "fa-regular fa-heart";
            const favColor = isFav ? "color: var(--danger);" : "color: var(--texto-muted);";

            grid.innerHTML += `
                <div class="glass-card" style="display: flex; flex-direction: column; justify-content: space-between; gap: var(--sp-3);">
                    <div style="display:flex; gap:var(--sp-4); align-items:center; position: relative;">
                        <img src="${pro.foto}" class="avatar avatar--lg" alt="${pro.nome}">
                        <div>
                            <h3>${pro.nome}</h3>
                            <div class="stars"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
                            <p style="font-size:11px; color:var(--texto-claro); margin-top:2px;">${pro.idade} anos &bull; <span style="font-weight:700; color:var(--accent);">${pro.genero}</span></p>
                        </div>
                        <button onclick="app.toggleFavorite('${pro.id}')" style="position: absolute; top: 0; right: 0; background: none; border: none; font-size: 1.3rem; cursor: pointer; ${favColor}"><i class="${favIcon}"></i></button>
                    </div>
                    <p style="margin-top:var(--sp-2); font-size:var(--fs-sm); font-style:italic; background:rgba(0,0,0,0.15); padding:var(--sp-2); border-radius:var(--r-sm);">"${pro.descricao}"</p>
                    <div style="display:flex; gap:var(--sp-2); margin-top:var(--sp-4);">
                        <button class="btn btn--outline btn--sm btn--block" onclick="app.openChatWorkspaceDirectly('${pro.id}')">Chat</button>
                        <button class="btn btn--primary btn--sm btn--block" onclick="app.openHiringProcess('${pro.id}')">Contratar</button>
                    </div>
                </div>`;
        });
    }

    toggleFavorite(proId) {
        const index = this.favoritos.indexOf(proId);
        const pro = this.profissionais.find(p => p.id === proId);

        if (index === -1) {
            this.favoritos.push(proId);
            this.showToast(`${pro.nome} adicionado aos favoritos!`, "success");
        } else {
            this.favoritos.splice(index, 1);
            this.showToast(`${pro.nome} removido dos favoritos.`, "info");
        }

        this.renderFilteredList();
        if (!document.getElementById("view-favoritos").classList.contains("hidden")) {
            this.showFavoritosUI();
        }
    }

    showFavoritosUI() {
        const grid = document.getElementById("grid-profissionais-favoritos");
        if (!grid) return;
        grid.innerHTML = "";

        if (this.favoritos.length === 0) {
            grid.innerHTML = `<p style="color:var(--texto-muted); text-align:center; grid-column:1/-1; padding:var(--sp-12);">Você não favoritou nenhum profissional ainda.</p>`;
            this.navigate('favoritos');
            return;
        }

        const favoritados = this.profissionais.filter(p => this.favoritos.includes(p.id));
        favoritados.forEach(pro => {
            grid.innerHTML += `
                <div class="glass-card">
                    <div style="display:flex; gap:var(--sp-4); align-items:center; position: relative;">
                        <img src="${pro.foto}" class="avatar avatar--lg" alt="${pro.nome}">
                        <div>
                            <h3>${pro.nome}</h3>
                            <p style="font-size:11px; text-transform:uppercase; color:var(--accent); font-weight:700;">${pro.profissao}</p>
                        </div>
                        <button onclick="app.toggleFavorite('${pro.id}')" style="position: absolute; top: 0; right: 0; background: none; border: none; font-size: 1.3rem; cursor: pointer; color: var(--danger);"><i class="fa-solid fa-heart"></i></button>
                    </div>
                    <div style="display:flex; gap:var(--sp-2); margin-top:var(--sp-4);">
                        <button class="btn btn--outline btn--sm btn--block" onclick="app.openChatWorkspaceDirectly('${pro.id}')">Abrir Chat</button>
                        <button class="btn btn--primary btn--sm btn--block" onclick="app.openHiringProcess('${pro.id}')">Contratar</button>
                    </div>
                </div>`;
        });
        this.navigate('favoritos');
    }

    openHiringProcess(proId) {
        if (!this.currentUser) {
            this.showToast("Acesso Negado. Efetue autenticação prévia.", "error");
            this.navigate('login-cliente');
            return;
        }
        this.selectedProForService = this.profissionais.find(p => p.id === proId);
        document.getElementById("modal-hire-pro-id").value = proId;
        this.toggleDateTimeFields(false);
        
        const modal = document.getElementById("modal-contratacao");
        if (modal) modal.style.display = "flex";
    }

    toggleDateTimeFields(show) {
        const group = document.getElementById("modal-hire-datetime-group");
        const dataInput = document.getElementById("modal-hire-data");
        const horaInput = document.getElementById("modal-hire-hora");
        
        if (group && dataInput && horaInput) {
            if (show) {
                group.classList.remove("hidden");
                dataInput.required = true;
                horaInput.required = true;
            } else {
                group.classList.add("hidden");
                dataInput.required = false;
                horaInput.required = false;
                dataInput.value = "";
                horaInput.value = "";
            }
        }
    }

    closeContratacaoModal() {
        const modal = document.getElementById("modal-contratacao");
        if (modal) modal.style.display = "none";
        document.getElementById("form-solicitar-servico").reset();
        this.toggleDateTimeFields(false);
    }

    confirmHiringProcess(e) {
        e.preventDefault();
        const pro = this.selectedProForService;
        const urgenciaInput = document.querySelector('input[name="urgencia-nivel"]:checked');
        const desc = document.getElementById("modal-hire-descricao").value;

        if (!urgenciaInput || !desc) {
            this.showToast("Por favor, relate o problema e determine a urgência.", "error");
            return;
        }
        
        const urgenciaNivel = urgenciaInput.value;
        let dataFinal = "", horaFinal = "";

        if (urgenciaNivel === "Agendar") {
            const rData = document.getElementById("modal-hire-data").value;
            const rHora = document.getElementById("modal-hire-hora").value;
            if(!rData || !rHora) { 
                this.showToast("Selecione o dia e o horário no calendário.", "error");
                return; 
            }
            const [ano, mes, dia] = rData.split("-");
            dataFinal = `${dia}/${mes}/${ano}`; horaFinal = rHora;
        } else {
            dataFinal = "Hoje (Urgente)";
            horaFinal = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
        }

        const novoAtend = {
            id: `atend-${Date.now()}`,
            profissionalNome: pro.nome,
            profissao: pro.profissao,
            urgencia: urgenciaNivel,
            descricao: desc,
            dataSolicitacao: dataFinal,
            hora: horaFinal,
            statusProblema: null, 
            notaAvaliacao: null
        };

        this.agendaClientes.push(novoAtend);
        this.showToast("Ordem de Serviço registrada com sucesso!", "success");
        this.closeContratacaoModal();
        this.openChatWorkspaceDirectly(pro.id);
    }

    openChatWorkspaceDirectly(proId) {
        const pro = this.profissionais.find(p => p.id === proId) || this.selectedProForService || { nome: "Usuário", foto: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100" };
        document.getElementById("chat-target-name").innerText = pro.nome;
        document.getElementById("chat-target-avatar").src = pro.foto;

        document.getElementById("chat-messages-history").innerHTML = `
            <div style="align-self: flex-start; background: rgba(255,255,255,0.1); padding: var(--sp-2) var(--sp-3); border-radius: var(--r-md); font-size:var(--fs-sm); max-width: 85%;">
                <p style="margin:0; font-size:10px; color:var(--accent); font-weight:700;">Canal Criptografado</p>
                <p style="margin:0;">Olá! Conexão de chat segura estabelecida de ponta a ponta.</p>
            </div>`;

        const feedbackBox = document.getElementById("client-feedback-box");
        if (this.currentRole === 'cliente') {
            feedbackBox.classList.remove("hidden");
            this.setInteractiveRating(5); 
        } else {
            feedbackBox.classList.add("hidden");
        }

        this.loadAgendaUI();
        this.navigate('workspace-servico');
    }

    setInteractiveRating(rating) {
        this.currentInteractiveRating = rating;
        for (let i = 1; i <= 5; i++) {
            const starIcon = document.querySelector(`#interactive-stars [data-star="${i}"]`);
            if (starIcon) {
                if (i <= rating) {
                    starIcon.className = "fa-solid fa-star";
                    starIcon.style.color = "var(--amarelo-500)";
                } else {
                    starIcon.className = "fa-regular fa-star";
                    starIcon.style.color = "var(--cinza-400)";
                }
            }
        }
    }

    submitClientFeedback() {
        const statusProblema = document.getElementById("feedback-status-problema").value;
        
        if (this.agendaClientes.length === 0) {
            this.showToast("Nenhum chamado ativo para aplicar avaliação.", "error");
            return;
        }

        const ultimoChamado = this.agendaClientes[this.agendaClientes.length - 1];
        ultimoChamado.statusProblema = statusProblema;
        ultimoChamado.notaAvaliacao = this.currentInteractiveRating;

        this.showToast(`Visita encerrada! Status: [${statusProblema}] & Nota: [${this.currentInteractiveRating} ★]`, "success");
        this.loadAgendaUI();
    }

    sendMessageChat(e) {
        e.preventDefault();
        const input = document.getElementById("chat-input-text");
        const texto = input.value.trim();
        if(!texto) return;

        const history = document.getElementById("chat-messages-history");
        history.innerHTML += `
            <div style="align-self: flex-end; background: var(--grad-laranja); padding: var(--sp-2) var(--sp-3); border-radius: var(--r-md); font-size:var(--fs-sm); max-width:85%;">
                <p style="margin:0; font-size:10px; opacity:0.8; font-weight:700;">Você</p>
                <p style="margin:0;">${texto}</p>
            </div>`;
        input.value = "";
        history.scrollTop = history.scrollHeight;
    }

    loadAgendaUI() {
        const container = document.getElementById("container-agenda-lista");
        if (!container) return;

        if (this.currentRole === 'cliente') {
            document.getElementById("agenda-count").innerText = `${this.agendaClientes.length} Serviços`;
            container.innerHTML = "";

            if (this.agendaClientes.length === 0) {
                container.innerHTML = `<p style="color:var(--texto-muted); text-align:center; padding-top:var(--sp-4);">Nenhum chamado histórico registrado.</p>`;
                return;
            }

            this.agendaClientes.forEach(item => {
                let bColor = "var(--azul-500)";
                if(item.urgencia === "Agora") bColor = "var(--danger)";
                if(item.urgencia === "Hoje") bColor = "var(--warning)";

                let statusBadgeHTML = "";
                if (item.statusProblema) {
                    let statusColor = "var(--success)";
                    if (item.statusProblema === "Não Solucionado") statusColor = "var(--danger)";
                    if (item.statusProblema === "Sendo Resolvido") statusColor = "var(--warning)";
                    statusBadgeHTML = `<div style="margin-top: var(--sp-2); font-size: 11px; font-weight: 700; color: ${statusColor}; border-top: 1px dashed rgba(0,0,0,0.1); padding-top:4px;"><i class="fa-solid fa-circle-nodes"></i> Pós-Visita: ${item.statusProblema} (${item.notaAvaliacao} ★)</div>`;
                }

                container.innerHTML += `
                    <div class="card-light" style="padding: var(--sp-4); border-left:4px solid ${bColor}; margin-bottom: 2px;">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                            <h4 style="margin:0; color:var(--texto-escuro);">${item.profissionalNome}</h4>
                            <span class="badge" style="background:${bColor}; color:#fff; font-size:9px;">${item.urgencia.toUpperCase()}</span>
                        </div>
                        <p style="margin:4px 0; font-size:11px; color:var(--texto-escuro-muted); font-style:italic;">"${item.descricao}"</p>
                        <p style="margin:0; font-size:11px; font-weight:700; color:var(--texto-escuro);"><i class="fa-solid fa-clock"></i> Atendimento: ${item.dataSolicitacao} às ${item.hora}</p>
                        ${statusBadgeHTML}
                    </div>`;
            });
        } else {
            document.getElementById("agenda-count").innerText = `${this.agendaProfissionais.length} Serviços`;
            container.innerHTML = "";

            if (this.agendaProfissionais.length === 0) {
                container.innerHTML = `<p style="color:var(--texto-muted); text-align:center; padding-top:var(--sp-4);">Nenhum serviço aceito em andamento.</p>`;
                return;
            }

            this.agendaProfissionais.forEach(item => {
                container.innerHTML += `
                    <div class="card-light" style="padding: var(--sp-4); border-left:4px solid var(--success); margin-bottom: 2px;">
                        <h4 style="margin:0; color:var(--texto-escuro);">${item.profissionalNome}</h4>
                        <p style="margin:2px 0; font-size:11px; color:var(--accent); font-weight:700; text-transform:uppercase;">${item.profissao}</p>
                        <p style="margin:0; font-size:11px; color:var(--texto-escuro-muted); font-style:italic;">"${item.descricao}"</p>
                    </div>`;
            });
        }
    }

    recusarChamadoPro(cardId) {
        const card = document.getElementById(cardId);
        if (card) { card.remove(); document.getElementById("pro-chamados-count").innerText = "0 Pedidos"; this.showToast("Chamado recusado com sucesso.", "info"); }
    }

    aceitarChamadoPro(cardId, clienteNome, profissao, urgencia, desc) {
        const card = document.getElementById(cardId); if (card) card.remove();
        document.getElementById("pro-chamados-count").innerText = "0 Pedidos";

        const novoContratoPro = {
            id: `atend-${Date.now()}`,
            profissionalNome: `Contratante: ${clienteNome}`,
            profissao: profissao,
            urgencia: urgencia,
            descricao: desc,
            status: "A caminho"
        };

        this.agendaProfissionais.push(novoContratoPro);
        this.showToast("Ordem de serviço assumida!", "success");
        this.loadProDashboardUI();
        
        this.selectedProForService = { nome: clienteNome, foto: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100" };
        this.openChatWorkspaceDirectly();
    }

    loadProDashboardUI() {
        const container = document.getElementById("container-pro-agenda-lista");
        if (!container) return;
        if(this.agendaProfissionais.length === 0) {
            container.innerHTML = `<p style="color:var(--texto-muted); text-align:center; padding-top:var(--sp-6);">Nenhuma ordem de serviço ativa em sua grade própria.</p>`; return;
        }
        container.innerHTML = "";
        this.agendaProfissionais.forEach(item => {
            container.innerHTML += `
                <div class="card-light" style="padding: var(--sp-4); margin-bottom: var(--sp-2); border-left: 4px solid var(--success);">
                    <h4 style="margin:0; color:var(--texto-escuro);">${item.profissionalNome}</h4>
                    <p style="margin:2px 0; font-size:11px; color:var(--accent); font-weight:700; text-transform:uppercase;">${item.profissao}</p>
                    <p style="margin:0; font-size:11px; color:var(--texto-escuro-muted); font-style:italic;">"${item.descricao}"</p>
                </div>`;
        });
    }

    logout() {
        this.currentUser = null; this.currentRole = null;
        this.favoritos = [];
        document.getElementById("nav-auth-buttons").classList.remove("hidden");
        document.getElementById("nav-user-profile").classList.add("hidden");
        document.getElementById("nav-username").innerText = "Usuário";
        document.getElementById("btn-workspace-back").setAttribute("onclick", "app.navigate('dashboard-cliente')");
        this.showToast("Conexão encerrada com segurança.", "info");
        this.navigate('landing');
    }
}

const app = new FazAiApp();
window.addEventListener("DOMContentLoaded", () => app.init());