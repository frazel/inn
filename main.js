console.log("Bear Skins site loaded!");

// Fake login for now – replaces with real WAX / Anchor later
const connectBtn = document.getElementById("connect-btn");
const walletSection = document.getElementById("wallet-section");
const walletNameEl = document.getElementById("wallet-name");
const nftListEl = document.getElementById("nft-list");

connectBtn.addEventListener("click", () => {
  // Pretend user logged in
  const fakeWallet = "frazel.wam";

  walletNameEl.textContent = "Wallet: " + fakeWallet;
  walletSection.style.display = "block";

  renderFakeNFTs();
});

function renderFakeNFTs() {
  nftListEl.innerHTML = "";

  const fakeNFTs = [
    { name: "Bear #1" },
    { name: "Pickle Champion" },
    { name: "Mad Hatter Inn Pass" }
  ];

  fakeNFTs.forEach(nft => {
    const card = document.createElement("div");
    card.className = "nft-card";
    card.textContent = nft.name;
    nftListEl.appendChild(card);
  });
}
