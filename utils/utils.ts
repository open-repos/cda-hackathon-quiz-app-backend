class Utils {
  static randomPick(arr: Array<string>) {
    return arr[Math.floor(Math.random()*arr.length)];
  }
}

module.exports = Utils;