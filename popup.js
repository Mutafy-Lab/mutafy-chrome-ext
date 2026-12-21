(function () {
  const $ = id => document.getElementById(id);
  function load() {
    const p = MutafyFX.MARKET_PRESETS[$("mkt").value] || MutafyFX.MARKET_PRESETS.shopee_my;
    $("sell").value = p.sell;
    $("cogs").value = p.cogs;
    $("ad").value = p.ad;
    calc();
  }
  function calc() {
    const key = $("mkt").value;
    const p = MutafyFX.MARKET_PRESETS[key] || MutafyFX.MARKET_PRESETS.shopee_my;
    const r = MutafyMath.calcMarketplaceProfit({
      platform: key,
      sellPrice: Number($("sell").value || 0),
      cogs: Number($("cogs").value || 0),
      commissionPct: p.commission,
      txnFeePct: p.txn,
      programmePct: p.prog,
      affiliatePct: p.aff,
      flatSupportFee: p.flat,
      feeTaxPct: p.tax,
      shippingPackaging: p.pack,
      adSpendPerOrder: Number($("ad").value || 0),
      returnRatePct: p.ret,
    });
    $("outBox").className = "out" + (r.netProfit < 0 ? " bad" : "");
    $("outProfit").textContent = `${MutafyFX.formatMoney(r.netProfit, p.currency)} (${r.netMarginPct.toFixed(1)}%)`;
    $("outMeta").textContent = `Fees: ${MutafyFX.formatMoney(r.totalMarketplaceFees, p.currency)} · BE-ROAS: ${r.breakEvenRoas || "N/A"}x`;
  }
  $("mkt").addEventListener("change", load);
  ["sell", "cogs", "ad"].forEach(id => $(id).addEventListener("input", calc));
  load();
})();
