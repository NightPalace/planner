// pages/stats/stats.js - 月度统计页面
const storage = require('../../utils/storage');
const dateUtils = require('../../utils/date');
const statsUtils = require('../../utils/stats');

Page({
  data: {
    habits: [],
    records: [],
    currentYear: new Date().getFullYear(),
    currentMonth: new Date().getMonth(),
    monthlyStats: [],
    monthName: '',
    overallStats: {
      avgCompletion: 0,
      totalHabits: 0,
      excellentHabits: 0
    }
  },

  onLoad() {
    this.loadData();
  },

  onShow() {
    this.loadData();
  },

  loadData() {
    const habits = storage.getHabits();
    const records = storage.getRecords();
    
    this.setData({
      habits,
      records,
      monthName: dateUtils.getMonthName(new Date(this.data.currentYear, this.data.currentMonth))
    });
    
    this.calculateStats();
  },

  calculateStats() {
    const { habits, records, currentYear, currentMonth } = this.data;
    
    if (habits.length === 0) {
      this.setData({
        monthlyStats: [],
        overallStats: {
          avgCompletion: 0,
          totalHabits: 0,
          excellentHabits: 0
        }
      });
      return;
    }

    const monthlyStats = statsUtils.getMonthlyStats(habits, records);
    
    // 计算总体统计
    const avgCompletion = monthlyStats.length > 0 
      ? Math.round(monthlyStats.reduce((sum, stat) => sum + stat.completionRate, 0) / monthlyStats.length)
      : 0;
    const excellentHabits = monthlyStats.filter(stat => stat.completionRate >= 90).length;
    
    this.setData({
      monthlyStats,
      overallStats: {
        avgCompletion,
        totalHabits: monthlyStats.length,
        excellentHabits
      }
    });
  },

  // 月份导航
  navigateMonth(e) {
    const { direction } = e.currentTarget.dataset;
    let { currentYear, currentMonth } = this.data;
    
    if (direction === 'next') {
      if (currentMonth === 11) {
        currentMonth = 0;
        currentYear++;
      } else {
        currentMonth++;
      }
    } else {
      if (currentMonth === 0) {
        currentMonth = 11;
        currentYear--;
      } else {
        currentMonth--;
      }
    }
    
    this.setData({
      currentYear,
      currentMonth,
      monthName: dateUtils.getMonthName(new Date(currentYear, currentMonth))
    });
    
    this.calculateStats();
  },

  goToCurrentMonth() {
    const now = new Date();
    this.setData({
      currentYear: now.getFullYear(),
      currentMonth: now.getMonth(),
      monthName: dateUtils.getMonthName(now)
    });
    
    this.calculateStats();
  },

  // 获取完成率颜色类
  getCompletionColorClass(completionRate) {
    if (completionRate >= 90) return 'excellent';
    if (completionRate >= 70) return 'good';
    if (completionRate >= 50) return 'fair';
    return 'poor';
  },

  // 获取完成率标签
  getCompletionLabel(completionRate) {
    if (completionRate >= 90) return '优秀';
    if (completionRate >= 70) return '良好';
    if (completionRate >= 50) return '一般';
    return '需改进';
  },

  // 跳转到添加习惯页面
  goToAddHabit() {
    wx.switchTab({
      url: '/pages/index/index'
    });
  }
});