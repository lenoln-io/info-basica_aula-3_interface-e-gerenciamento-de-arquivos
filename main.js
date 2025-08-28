let currentSlideIndex = 0;
const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;

document.getElementById("totalSlides").textContent = totalSlides;

function updateProgress() {
	const progress = ((currentSlideIndex + 1) / totalSlides) * 100;
	document.getElementById("progressBar").style.width = progress + "%";
	document.getElementById("currentSlide").textContent = currentSlideIndex + 1;
}

function showSlide(index) {
	slides.forEach((slide) => slide.classList.remove("active"));
	slides[index].classList.add("active");
	updateProgress();
}

function nextSlide() {
	if (currentSlideIndex < totalSlides - 1) {
		currentSlideIndex++;
		showSlide(currentSlideIndex);
	}
}

function previousSlide() {
	if (currentSlideIndex > 0) {
		currentSlideIndex--;
		showSlide(currentSlideIndex);
	}
}

// Funções interativas específicas
function showObjective(type) {
	const detail = document.getElementById("objectiveDetail");
	detail.classList.remove("hidden");
}

function showTooltip(title, description) {
	const tooltip = document.getElementById("tooltip");
	document.getElementById("tooltipTitle").textContent = title;
	document.getElementById("tooltipDesc").textContent = description;
	tooltip.classList.add("show");

	setTimeout(() => {
		tooltip.classList.remove("show");
	}, 3000);
}

function toggleStartMenu() {
	const menu = document.getElementById("startMenuSim");
	const btn = document.getElementById("startMenuBtn");

	if (menu.classList.contains("hidden")) {
		menu.classList.remove("hidden");
		btn.textContent = "Fechar Menu";
	} else {
		menu.classList.add("hidden");
		btn.textContent = "Abrir Menu";
	}
}

function showAppDetail(appName) {
	const detail = document.getElementById("appDetail");
	const title = document.getElementById("appTitle");
	const desc = document.getElementById("appDescription");
	const tip = document.getElementById("appTip");

	const appInfo = {
		Configurações: {
			desc: "Central de controle do Windows para personalizar sistema, contas, rede e muito mais.",
			tip: "Use Win + I para abrir rapidamente as configurações.",
		},
		Explorador: {
			desc: "Gerenciador de arquivos para navegar, organizar e manipular pastas e documentos.",
			tip: "Win + E é o atalho mais usado pelos profissionais.",
		},
		"Microsoft Edge": {
			desc: "Navegador web moderno e seguro para acessar sites e aplicações online.",
			tip: "Sincronize seus favoritos entre dispositivos com uma conta Microsoft.",
		},
	};

	title.textContent = appName;
	desc.textContent = appInfo[appName].desc;
	tip.textContent = appInfo[appName].tip;
	detail.classList.remove("hidden");
}

function minimizeWindow() {
	const windowSim = document.getElementById("windowSim");
	windowSim.style.transform = "scale(0.1)";
	windowSim.style.opacity = "0.3";
}

function maximizeWindow() {
	const windowSim = document.getElementById("windowSim");
	windowSim.style.transform = "scale(1.1)";
	windowSim.style.width = "100%";
}

function closeWindow() {
	const windowSim = document.getElementById("windowSim");
	windowSim.style.opacity = "0";
}

function resetWindow() {
	const windowSim = document.getElementById("windowSim");
	windowSim.style.transform = "scale(1)";
	windowSim.style.opacity = "1";
	windowSim.style.width = "auto";
}

function switchView(viewType) {
	// Reset all buttons
	document.querySelectorAll(".view-btn").forEach((btn) => {
		btn.className =
			"view-btn bg-slate-300 text-slate-700 px-4 py-2 rounded-lg text-sm transition-colors";
	});

	// Activate selected button
	document.getElementById(
		"view" + viewType.charAt(0).toUpperCase() + viewType.slice(1),
	).className =
		"view-btn bg-blue-500 text-white px-4 py-2 rounded-lg text-sm transition-colors";

	// Hide all views
	document.querySelectorAll(".view-content").forEach((view) => {
		view.classList.add("hidden");
	});

	// Show selected view
	document.getElementById(viewType + "View").classList.remove("hidden");
}

function expandFolder(folderId) {
	const content = document.getElementById(folderId + "Content");
	const icon = document.getElementById(folderId + "Icon");

	if (content.classList.contains("hidden")) {
		content.classList.remove("hidden");
		icon.textContent = "📂";
	} else {
		content.classList.add("hidden");
		icon.textContent = "📁";
	}
}

function createNewFile() {
	const fileList = document.getElementById("fileList");
	const newFile = document.createElement("div");
	newFile.className =
		"file-item flex items-center justify-between p-3 bg-white rounded-lg";
	newFile.innerHTML = `
        <div class="flex items-center space-x-3">
            <span class="text-lg">📄</span>
            <span class="text-sm text-slate-800">NovoArquivo.txt</span>
        </div>
        <div class="flex space-x-2">
            <button class="text-blue-500 hover:text-blue-700 text-xs" onclick="renameFile('novo')">Renomear</button>
            <button class="text-green-500 hover:text-green-700 text-xs" onclick="copyFile('novo')">Copiar</button>
            <button class="text-red-500 hover:text-red-700 text-xs" onclick="deleteFile('novo')">Excluir</button>
        </div>
    `;
	fileList.appendChild(newFile);
	showOperationFeedback("Novo arquivo criado com sucesso!");
}

function showOperationFeedback(message) {
	const feedback = document.getElementById("operationFeedback");
	feedback.textContent = message;
	feedback.classList.remove("hidden");

	setTimeout(() => {
		feedback.classList.add("hidden");
	}, 3000);
}

function deleteFile(fileId) {
	const fileItem = document.querySelector(`[data-file="${fileId}"]`);
	if (fileItem) {
		fileItem.remove();
		showOperationFeedback("Arquivo excluído com sucesso!");
	}
}

function copyFile(fileId) {
	showOperationFeedback("Arquivo copiado para a área de transferência!");
}

function renameFile(fileId) {
	showOperationFeedback("Arquivo renomeado com sucesso!");
}

function checkAnswer(answer, isCorrect) {
	const challenge = document.getElementById("shortcutChallenge");
	if (isCorrect) {
		challenge.innerHTML = `
            <div class="text-4xl mb-4">🎉</div>
            <p class="text-green-600 font-medium mb-4">Correto! Win + E abre o Explorador.</p>
            <button class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm transition-colors" onclick="nextChallenge()">
                Próxima Pergunta
            </button>
        `;
	} else {
		challenge.innerHTML = `
            <div class="text-4xl mb-4">❌</div>
            <p class="text-red-600 font-medium mb-4">Incorreto. A resposta correta é Win + E.</p>
            <button class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm transition-colors" onclick="nextChallenge()">
                Tentar Novamente
            </button>
        `;
	}
}

function restartPresentation() {
	currentSlideIndex = 0;
	showSlide(0);
}

// Keyboard navigation
document.addEventListener("keydown", function (event) {
	if (event.key === "ArrowRight" || event.key === " ") {
		event.preventDefault();
		nextSlide();
	} else if (event.key === "ArrowLeft") {
		event.preventDefault();
		previousSlide();
	}
});

// Initialize
updateProgress();
