// ========== AASHTO 93 MAIN CALCULATIONS ==========

class AASHTO93 {
  // محاسبه عدد ساختاری (SN) برای روسازی انعطاف‌پذیر
  static calculateFlexibleSN(W18, R, So, Mr, Pi, Pt) {
    // تبدیل قابلیت اطمینان به Z (نرمال استاندارد)
    const Zr = this.getZFromReliability(R);

    // افت سرویس‌دهی
    const deltaPSI = Pi - Pt;

    // معادله اصلی AASHTO 93 (حل عددی برای SN)
    let SN = 2.0; // حدس اولیه
    let maxIter = 100;
    let tolerance = 0.0001;

    for (let iter = 0; iter < maxIter; iter++) {
      const logW18 = this.log10(W18);
      const logSN = this.log10(SN + 1);

      const left = logW18;
      const right =
        Zr * So +
        9.36 * logSN -
        0.2 +
        (this.log10(deltaPSI / 2.7) + 0.4) / 0.4 +
        2.32 * this.log10(Mr) -
        8.07;

      const error = left - right;

      if (Math.abs(error) < tolerance) {
        return SN;
      }

      // روش نیوتن-رافسون ساده شده
      const derivative = -9.36 / (SN + 1) / Math.log(10);
      SN = SN - error / derivative;

      if (SN < 0.5) SN = 0.5;
      if (SN > 6) SN = 6;
    }

    return SN;
  }

  // محاسبه ضخامت دال کانکریتی برای روسازی صلب
  static calculateRigidThickness(W18, MR, Ec, k, R, So, J, Cd, Pi, Pt) {
    const Zr = this.getZFromReliability(R);
    const deltaPSI = Pi - Pt;

    // حل عددی برای D (ضخامت)
    let D = 6.0; // حدس اولیه (اینچ)
    let maxIter = 100;
    let tolerance = 0.001;

    for (let iter = 0; iter < maxIter; iter++) {
      const logW18 = this.log10(W18);

      // محاسبه l (radius of relative stiffness)
      const l = Math.pow(
        (Ec * Math.pow(D, 3)) / (12 * (1 - 0.15 * 0.15) * k),
        0.25,
      );

      // ضریب انتقال تنش
      const term1 = Math.pow(D, 0.75);
      const term2 = Math.pow(l, -0.5);
      const Jfactor = J * term1 * term2;

      const right =
        Zr * So +
        7.35 * this.log10(D + 1) -
        0.06 +
        (this.log10(deltaPSI / 3.0) + 0.4) /
          (1 + 1.624e7 / Math.pow(D + 1, 8.46)) +
        4.22 * Jfactor * (this.log10(MR * Cd) - 0.32 * this.log10(Ec));

      const error = logW18 - right;

      if (Math.abs(error) < tolerance) {
        return D;
      }

      // مشتق تقریبی
      const Dplus = D * 1.01;
      const lPlus = Math.pow(
        (Ec * Math.pow(Dplus, 3)) / (12 * (1 - 0.15 * 0.15) * k),
        0.25,
      );
      const JfactorPlus = J * Math.pow(Dplus, 0.75) * Math.pow(lPlus, -0.5);

      const rightPlus =
        Zr * So +
        7.35 * this.log10(Dplus + 1) -
        0.06 +
        (this.log10(deltaPSI / 3.0) + 0.4) /
          (1 + 1.624e7 / Math.pow(Dplus + 1, 8.46)) +
        4.22 * JfactorPlus * (this.log10(MR * Cd) - 0.32 * this.log10(Ec));

      const derivative = (rightPlus - right) / (Dplus - D);

      D = D - error / derivative;

      if (D < 4) D = 4;
      if (D > 20) D = 20;
    }

    return D;
  }

  // محاسبه ESALs
  static calculateESALs(vehicleData, growthRate, years, laneFactor = 1) {
    let totalFlex = 0;
    let totalRigid = 0;

    // فاکتور رشد (رشد هندسی)
    const growthFactor =
      (Math.pow(1 + growthRate / 100, years) - 1) / (growthRate / 100);

    for (const vehicle of vehicleData) {
      const dailyCount = vehicle.count;
      const flexFactor = vehicle.flexFactor;
      const rigidFactor = vehicle.rigidFactor;

      // محاسبه ESAL روزانه
      const dailyFlex = dailyCount * flexFactor;
      const dailyRigid = dailyCount * rigidFactor;

      // اعمال ضریب رشد و تعداد روزها
      totalFlex += dailyFlex * 365 * growthFactor * laneFactor;
      totalRigid += dailyRigid * 365 * growthFactor * laneFactor;
    }

    return {
      flexible: totalFlex,
      rigid: totalRigid,
    };
  }

  // محاسبه SN برای لایه‌ها
  static calculateLayerSN(layers) {
    let totalSN = 0;

    for (const layer of layers) {
      const ai = layer.coefficient;
      const mi = layer.drainage;
      const Di = layer.thickness;

      totalSN += ai * mi * Di;
    }

    return totalSN;
  }

  // بررسی کفایت طرح
  static checkDesign(SNcalculated, SNrequired) {
    const ratio = SNcalculated / SNrequired;
    const margin = (ratio - 1) * 100;

    return {
      sufficient: SNcalculated >= SNrequired,
      ratio: ratio,
      margin: margin,
      status: margin >= 10 ? "عالی" : margin >= 0 ? "قابل قبول" : "ناکافی",
    };
  }

  // محاسبه عمر باقیمانده
  static calculateRemainingLife(currentTraffic, designTraffic) {
    const used = (currentTraffic / designTraffic) * 100;
    const remaining = 100 - used;

    return {
      usedPercent: used,
      remainingPercent: remaining,
      status:
        remaining > 50
          ? "🟢 عالی"
          : remaining > 20
            ? "🟡 متوسط"
            : "🔴 نیاز به تعمیر",
    };
  }

  // توابع کمکی
  static getZFromReliability(R) {
    // مقادیر Z برای سطوح اطمینان مختلف
    const reliabilityTable = {
      50: 0.0,
      60: 0.253,
      70: 0.524,
      75: 0.674,
      80: 0.841,
      85: 1.037,
      90: 1.282,
      91: 1.341,
      92: 1.405,
      93: 1.476,
      94: 1.555,
      95: 1.645,
      96: 1.751,
      97: 1.881,
      98: 2.054,
      99: 2.326,
      99.9: 3.09,
      99.99: 3.75,
    };

    return reliabilityTable[R] || 0.841; // پیش‌فرض 80%
  }

  static log10(x) {
    return Math.log(x) / Math.log(10);
  }

  static getLayerCoefficient(material, modulus) {
    const coefficients = {
      asphalt: {
        400000: 0.42,
        300000: 0.36,
        200000: 0.3,
        100000: 0.2,
      },
      base: {
        100: 0.14, // CBR
        55: 0.12,
        45: 0.11,
        30: 0.09,
        20: 0.07,
      },
    };

    return coefficients[material]?.[modulus] || 0.1;
  }
}

// ========== OPTIMIZATION ENGINE (GENETIC ALGORITHM) ==========
class GeneticOptimizer {
  constructor(options) {
    this.populationSize = options.populationSize || 100;
    this.generations = options.generations || 50;
    this.mutationRate = options.mutationRate || 0.1;
    this.crossoverRate = options.crossoverRate || 0.8;
    this.constraints = options.constraints;
  }

  run() {
    let population = this.initializePopulation();

    for (let gen = 0; gen < this.generations; gen++) {
      // محاسبه fitness
      const fitness = population.map((ind) => this.calculateFitness(ind));

      // انتخاب
      const selected = this.selection(population, fitness);

      // تولید نسل جدید
      const newPopulation = [];

      while (newPopulation.length < this.populationSize) {
        if (Math.random() < this.crossoverRate) {
          const parent1 = this.selectIndividual(selected, fitness);
          const parent2 = this.selectIndividual(selected, fitness);

          const [child1, child2] = this.crossover(parent1, parent2);

          newPopulation.push(this.mutate(child1));
          if (newPopulation.length < this.populationSize) {
            newPopulation.push(this.mutate(child2));
          }
        } else {
          const parent = this.selectIndividual(selected, fitness);
          newPopulation.push(this.mutate(parent));
        }
      }

      population = newPopulation;
    }

    // بهترین جواب
    const best = this.getBest(population);

    return {
      thicknesses: best.genes,
      fitness: best.fitness,
      design: this.genesToDesign(best.genes),
    };
  }

  initializePopulation() {
    const population = [];

    for (let i = 0; i < this.populationSize; i++) {
      const genes = [
        this.randomInRange(
          this.constraints.asphalt.min,
          this.constraints.asphalt.max,
        ),
        this.randomInRange(
          this.constraints.base.min,
          this.constraints.base.max,
        ),
        this.randomInRange(
          this.constraints.subbase.min,
          this.constraints.subbase.max,
        ),
      ];
      population.push({ genes });
    }

    return population;
  }

  calculateFitness(individual) {
    const [asphalt, base, subbase] = individual.genes;

    // محاسبه SN
    const SN = 0.39 * 1.2 * asphalt + 0.13 * 1.0 * base + 0.09 * 0.8 * subbase;

    const SNrequired = 2.92;

    // محاسبه هزینه
    const cost = asphalt * 8500 + base * 3200 + subbase * 1800;

    // fitness ترکیبی از ایمنی و هزینه
    const safetyFitness = Math.min(SN / SNrequired, 1.5) * 100;
    const costFitness = Math.max(0, 100 - cost / 10000);

    return safetyFitness * 0.7 + costFitness * 0.3;
  }

  selection(population, fitness) {
    const totalFitness = fitness.reduce((a, b) => a + b, 0);
    const probabilities = fitness.map((f) => f / totalFitness);

    return population.map((ind, i) => ({
      individual: ind,
      probability: probabilities[i],
    }));
  }

  selectIndividual(selected, fitness) {
    const total = fitness.reduce((a, b) => a + b, 0);
    let rand = Math.random() * total;

    for (let i = 0; i < fitness.length; i++) {
      if (rand < fitness[i]) {
        return selected[i].individual;
      }
      rand -= fitness[i];
    }

    return selected[0].individual;
  }

  crossover(parent1, parent2) {
    const point = Math.floor(Math.random() * parent1.genes.length);

    const child1Genes = [
      ...parent1.genes.slice(0, point),
      ...parent2.genes.slice(point),
    ];

    const child2Genes = [
      ...parent2.genes.slice(0, point),
      ...parent1.genes.slice(point),
    ];

    return [{ genes: child1Genes }, { genes: child2Genes }];
  }

  mutate(individual) {
    const genes = [...individual.genes];

    for (let i = 0; i < genes.length; i++) {
      if (Math.random() < this.mutationRate) {
        genes[i] += this.randomInRange(-2, 2);
        genes[i] = Math.max(2, Math.min(50, genes[i]));
      }
    }

    return { genes };
  }

  getBest(population) {
    let best = population[0];
    let bestFitness = this.calculateFitness(best);

    for (let i = 1; i < population.length; i++) {
      const fitness = this.calculateFitness(population[i]);
      if (fitness > bestFitness) {
        best = population[i];
        bestFitness = fitness;
      }
    }

    return { ...best, fitness: bestFitness };
  }

  genesToDesign(genes) {
    const [asphalt, base, subbase] = genes;

    return {
      layers: [
        { name: "آسفالت", thickness: asphalt, cost: asphalt * 8500 },
        { name: "بیس", thickness: base, cost: base * 3200 },
        { name: "زیربیس", thickness: subbase, cost: subbase * 1800 },
      ],
      totalCost: asphalt * 8500 + base * 3200 + subbase * 1800,
      SN: 0.39 * 1.2 * asphalt + 0.13 * base + 0.09 * 0.8 * subbase,
    };
  }

  randomInRange(min, max) {
    return min + Math.random() * (max - min);
  }
}

// ========== SEISMIC ANALYSIS ==========
const SeismicAnalysis = {
  zones: {
    badakhshan: 0.35,
    kabul: 0.25,
    kandahar: 0.2,
    herat: 0.18,
    mazar: 0.22,
    jalalabad: 0.28,
  },

  calculateSeismicCoefficient(zone, soilType = "medium") {
    const pga = this.zones[zone] || 0.25;

    // ضرایب خاک
    const soilFactors = {
      soft: 1.5,
      medium: 1.2,
      stiff: 1.0,
      rock: 0.8,
    };

    const factor = soilFactors[soilType] || 1.2;

    return pga * factor;
  },

  adjustThickness(originalThickness, zone) {
    const coeff = this.calculateSeismicCoefficient(zone);
    const increase = coeff * 0.5; // 50% ضریب زلزله

    return originalThickness * (1 + increase);
  },

  checkLiquefaction(cbr, waterTable) {
    // بررسی پتانسیل روانگرایی
    if (cbr < 5 && waterTable < 3) {
      return {
        risk: "بالا",
        recommendation: "بهبود خاک یا زهکشی عمیق",
      };
    }

    return {
      risk: "پایین",
      recommendation: "خطر روانگرایی ناچیز",
    };
  },
};

// ========== SETTLEMENT CALCULATION ==========
const SettlementAnalysis = {
  calculateImmediateSettlement(q, B, E, nu = 0.3) {
    // فرمول نشست الاستیک
    const influenceFactor = 1.5; // ضریب شکل
    return (q * B * (1 - nu * nu) * influenceFactor) / E;
  },

  calculateConsolidationSettlement(H, e0, Cc, sigma0, deltasigma) {
    // فرمول نشست تحکیمی
    const OCR = 1; // نسبت پیش‌تحکیمی
    const settlement =
      (H / (1 + e0)) * Cc * Math.log10((sigma0 + deltasigma) / sigma0);

    return settlement;
  },

  getTotalSettlement(immediate, consolidation) {
    return {
      immediate: immediate,
      consolidation: consolidation,
      total: immediate + consolidation,
      status:
        immediate + consolidation < 2.5
          ? "🟢 مجاز"
          : immediate + consolidation < 5
            ? "🟡 قابل قبول"
            : "🔴 غیرمجاز",
    };
  },
};
