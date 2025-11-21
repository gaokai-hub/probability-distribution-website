// Probability Calculator Library for various distributions

// Math constants and utility functions
const PI = Math.PI;
const SQRT_2PI = Math.sqrt(2 * PI);

// Utility function: Factorial
function factorial(n) {
    if (n < 0) return NaN;
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

// Utility function: Combination (n choose k)
function combination(n, k) {
    if (k < 0 || k > n) return 0;
    if (k === 0 || k === n) return 1;
    k = Math.min(k, n - k); // Take advantage of symmetry
    let result = 1;
    for (let i = 1; i <= k; i++) {
        result *= (n - k + i) / i;
    }
    return Math.round(result);
}

// Normal Distribution
const NormalDistribution = {
    // Probability Density Function
    pdf: function(x, mean = 0, stdDev = 1) {
        const exponent = -0.5 * Math.pow((x - mean) / stdDev, 2);
        return Math.exp(exponent) / (stdDev * SQRT_2PI);
    },
    
    // Cumulative Distribution Function (using approximation)
    cdf: function(x, mean = 0, stdDev = 1) {
        const z = (x - mean) / stdDev;
        // Approximation of the error function
        const t = 1 / (1 + 0.2316419 * Math.abs(z));
        const d = 0.31938153 * t - 0.356563782 * t * t + 1.781477937 * t * t * t - 1.821255978 * t * t * t * t + 1.330274429 * t * t * t * t * t;
        
        let prob = 1 - (1 / SQRT_2PI) * Math.exp(-z * z / 2) * d;
        return z < 0 ? 1 - prob : prob;
    },
    
    // Calculate probability P(a < X < b)
    probability: function(a, b, mean = 0, stdDev = 1) {
        return this.cdf(b, mean, stdDev) - this.cdf(a, mean, stdDev);
    },
    
    // Generate data points for visualization
    generateData: function(min, max, points = 100, mean = 0, stdDev = 1) {
        const data = [];
        const step = (max - min) / (points - 1);
        
        for (let i = 0; i < points; i++) {
            const x = min + i * step;
            data.push({
                x: x,
                y: this.pdf(x, mean, stdDev)
            });
        }
        
        return data;
    }
};

// Binomial Distribution
const BinomialDistribution = {
    // Probability Mass Function
    pmf: function(k, n, p) {
        if (k < 0 || k > n || p < 0 || p > 1) return 0;
        return combination(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k);
    },
    
    // Cumulative Distribution Function
    cdf: function(k, n, p) {
        if (k < 0) return 0;
        if (k >= n) return 1;
        
        let sum = 0;
        for (let i = 0; i <= Math.floor(k); i++) {
            sum += this.pmf(i, n, p);
        }
        return sum;
    },
    
    // Calculate probability P(a ≤ X ≤ b)
    probability: function(a, b, n, p) {
        a = Math.max(0, Math.floor(a));
        b = Math.min(n, Math.floor(b));
        
        if (a > b) return 0;
        
        let sum = 0;
        for (let k = a; k <= b; k++) {
            sum += this.pmf(k, n, p);
        }
        return sum;
    },
    
    // Generate data points for visualization
    generateData: function(n, p) {
        const data = [];
        
        for (let k = 0; k <= n; k++) {
            data.push({
                x: k,
                y: this.pmf(k, n, p)
            });
        }
        
        return data;
    }
};

// Poisson Distribution
const PoissonDistribution = {
    // Probability Mass Function
    pmf: function(k, lambda) {
        if (k < 0 || lambda < 0) return 0;
        return Math.pow(lambda, k) * Math.exp(-lambda) / factorial(k);
    },
    
    // Cumulative Distribution Function
    cdf: function(k, lambda) {
        if (k < 0) return 0;
        
        let sum = 0;
        for (let i = 0; i <= Math.floor(k); i++) {
            sum += this.pmf(i, lambda);
        }
        return sum;
    },
    
    // Calculate probability P(a ≤ X ≤ b)
    probability: function(a, b, lambda) {
        a = Math.max(0, Math.floor(a));
        b = Math.floor(b);
        
        if (a > b) return 0;
        
        let sum = 0;
        for (let k = a; k <= b; k++) {
            sum += this.pmf(k, lambda);
        }
        return sum;
    },
    
    // Generate data points for visualization
    generateData: function(lambda, maxK = null) {
        const data = [];
        const limit = maxK || Math.ceil(lambda + 5 * Math.sqrt(lambda));
        
        for (let k = 0; k <= limit; k++) {
            data.push({
                x: k,
                y: this.pmf(k, lambda)
            });
        }
        
        return data;
    }
};

// Uniform Distribution
const UniformDistribution = {
    // Probability Density Function
    pdf: function(x, a = 0, b = 1) {
        if (x < a || x > b) return 0;
        return 1 / (b - a);
    },
    
    // Cumulative Distribution Function
    cdf: function(x, a = 0, b = 1) {
        if (x < a) return 0;
        if (x > b) return 1;
        return (x - a) / (b - a);
    },
    
    // Calculate probability P(c < X < d)
    probability: function(c, d, a = 0, b = 1) {
        const lower = Math.max(c, a);
        const upper = Math.min(d, b);
        return this.cdf(upper, a, b) - this.cdf(lower, a, b);
    },
    
    // Generate data points for visualization
    generateData: function(a = 0, b = 1, points = 100) {
        const data = [];
        // Extend range slightly for better visualization
        const min = a - (b - a) * 0.2;
        const max = b + (b - a) * 0.2;
        const step = (max - min) / (points - 1);
        
        for (let i = 0; i < points; i++) {
            const x = min + i * step;
            data.push({
                x: x,
                y: this.pdf(x, a, b)
            });
        }
        
        return data;
    }
};

// Export the distributions to be used globally
window.ProbabilityDistributions = {
    Normal: NormalDistribution,
    Binomial: BinomialDistribution,
    Poisson: PoissonDistribution,
    Uniform: UniformDistribution
};