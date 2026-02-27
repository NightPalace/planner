// pages/record/record.js - 习惯记录页面
const storage = require('../../utils/storage');
const dateUtils = require('../../utils/date');

Page({
  data: {
    habits: [],
    records: [],
    habitsWithStatus: [],
    currentYear: new Date().getFullYear(),
    currentMonth: new Date().getMonth(),
    selectedDate: dateUtils.getToday(),
    calendarDays: [],
    monthName: '',
    stats: {
      completed: 0,
      total: 0,
      percentage: 0
    }
  },

  onLoad() {
    this.loadData();
    this.updateCalendar();
  },

  onShow() {
    this.loadData();
  },

  loadData() {
    const habits = storage.getHabits().filter(h => h.isActive);
    const records = storage.getRecords();
    
    this.setData({
      habits,
      records
    });
    
    this.updateStats();
    this.updateHabitsWithStatus();
  },

  updateCalendar() {
    const { currentYear, currentMonth } = this.data;
    const monthRange = dateUtils.getMonthRange(new Date(currentYear, currentMonth));
    const firstDay = new Date(currentYear, currentMonth, 1);
    const startDate = new Date(firstDay);
    
    // 计算日历网格开始日期（周一为一周开始）
    const firstDayOfWeek = (firstDay.getDay() + 6) % 7;
    startDate.setDate(startDate.getDate() - firstDayOfWeek);
    
    const calendarDays = [];
    const current = new Date(startDate);
    
    // 生成6周的日历网格
    for (let i = 0; i < 42; i++) {
      const date = new Date(current);
      const dateStr = dateUtils.formatDate(date);
      const isCurrentMonth = date.getMonth() === currentMonth;
      const isToday = dateStr === dateUtils.getToday();
      const isSelected = dateStr === this.data.selectedDate;
      
      calendarDays.push({
        date: date.getDate(),
        dateStr,
        isCurrentMonth,
        isToday,
        isSelected
      });
      
      current.setDate(current.getDate() + 1);
    }
    
    this.setData({
      calendarDays,
      monthName: dateUtils.getMonthName(new Date(currentYear, currentMonth))
    });
  },

  updateStats() {
    const { habits, records, selectedDate } = this.data;
    const completedCount = habits.filter(habit => {
      const record = records.find(r => r.habitId === habit.id && r.date === selectedDate);
      return record && record.completed;
    }).length;
    
    const total = habits.length;
    const percentage = total > 0 ? Math.round((completedCount / total) * 100) : 0;
    
    this.setData({
      stats: {
        completed: completedCount,
        total: total,
        percentage: percentage
      }
    });
  },

  // 更新习惯列表，添加完成状态
  updateHabitsWithStatus() {
    const { habits, records, selectedDate } = this.data;
    const habitsWithStatus = habits.map(habit => {
      const record = records.find(r => r.habitId === habit.id && r.date === selectedDate);
      return {
        ...habit,
        isCompleted: record ? record.completed : false
      };
    });
    
    this.setData({
      habitsWithStatus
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
      currentMonth
    });
    
    this.updateCalendar();
  },

  goToCurrentMonth() {
    const now = new Date();
    this.setData({
      currentYear: now.getFullYear(),
      currentMonth: now.getMonth(),
      selectedDate: dateUtils.getToday()
    });
    
    this.updateCalendar();
    this.updateStats();
    this.updateHabitsWithStatus();
  },

  // 选择日期
  selectDate(e) {
    const { dateStr } = e.currentTarget.dataset;
    
    // 更新日历显示
    const calendarDays = this.data.calendarDays.map(day => ({
      ...day,
      isSelected: day.dateStr === dateStr
    }));
    
    this.setData({
      selectedDate: dateStr,
      calendarDays
    });
    
    this.updateStats();
    this.updateHabitsWithStatus();
  },

  // 切换习惯完成状态
  toggleHabitRecord(e) {
    const { habitId } = e.currentTarget.dataset;
    const { selectedDate, records } = this.data;
    
    const existingRecord = records.find(r => 
      r.habitId === habitId && r.date === selectedDate
    );

    let updatedRecords;
    if (existingRecord) {
      // 更新现有记录
      updatedRecords = records.map(r =>
        r.habitId === habitId && r.date === selectedDate
          ? { ...r, completed: !r.completed }
          : r
      );
    } else {
      // 创建新记录
      const newRecord = {
        id: Date.now().toString(),
        habitId,
        date: selectedDate,
        completed: true,
        note: ''
      };
      updatedRecords = [...records, newRecord];
    }

    storage.saveRecords(updatedRecords);
    
    this.setData({
      records: updatedRecords
    });
    
    this.updateStats();
    this.updateHabitsWithStatus();
  },


  // 格式化选定日期显示
  getSelectedDateDisplay() {
    const date = new Date(this.data.selectedDate);
    const today = new Date();
    const isToday = this.data.selectedDate === dateUtils.getToday();
    
    if (isToday) {
      return '今天';
    }
    
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekday = dateUtils.getWeekdayName(date);
    
    return `${month}月${day}日 ${weekday}`;
  },

  // 跳转到添加习惯页面
  goToAddHabit() {
    wx.switchTab({
      url: '/pages/index/index'
    });
  }
});