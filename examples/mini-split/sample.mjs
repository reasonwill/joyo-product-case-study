// Fictional, standalone example. This is not JOYO production code.
function prepare(total, members) {
  if (!Number.isSafeInteger(total) || total < 0 || !Array.isArray(members) || !members.length ||
      Array.from(members).some(name => typeof name !== 'string' || !name.trim()) || new Set(members).size !== members.length) {
    throw new Error('Provide a nonnegative whole amount and unique, nonempty member names.');
  }
  return {base: Math.floor(total / members.length), remainder: total % members.length};
}

function receipt(total, members, amounts, base) {
  return {
    currency: 'TWD', total,
    shares: members.map((name, i) => ({name, amount: amounts[i]})),
    extraUnits: members.flatMap((name, i) => amounts[i] > base ? [{name, units: amounts[i] - base}] : []),
  };
}

export function baseline({total, members}) {
  const {base} = prepare(total, members);
  return receipt(total, members, members.map(() => base), base);
}

export function fixed({total, members}) {
  const {base, remainder} = prepare(total, members);
  return receipt(total, members, members.map((_, i) => base + Number(i < remainder)), base);
}
