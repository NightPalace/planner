// 小程序存储工具类
const HABITS_KEY = 'planner-habits';
const RECORDS_KEY = 'planner-records';

const storage = {
  getHabits() {
    try {
      const data = wx.getStorageSync(HABITS_KEY);
      return data || [];
    } catch (error) {
      console.error('获取习惯数据失败:', error);
      return [];
    }
  },

  saveHabits(habits) {
    try {
      wx.setStorageSync(HABITS_KEY, habits);
    } catch (error) {
      console.error('保存习惯数据失败:', error);
    }
  },

  getRecords() {
    try {
      const data = wx.getStorageSync(RECORDS_KEY);
      return data || [];
    } catch (error) {
      console.error('获取记录数据失败:', error);
      return [];
    }
  },

  saveRecords(records) {
    try {
      wx.setStorageSync(RECORDS_KEY, records);
    } catch (error) {
      console.error('保存记录数据失败:', error);
    }
  },

  addHabit(habit) {
    const habits = this.getHabits();
    habits.push(habit);
    this.saveHabits(habits);
  },

  updateHabit(habitId, updates) {
    const habits = this.getHabits();
    const index = habits.findIndex(h => h.id === habitId);
    if (index !== -1) {
      habits[index] = { ...habits[index], ...updates };
      this.saveHabits(habits);
    }
  },

  deleteHabit(habitId) {
    const habits = this.getHabits().filter(h => h.id !== habitId);
    const records = this.getRecords().filter(r => r.habitId !== habitId);
    this.saveHabits(habits);
    this.saveRecords(records);
  },

  addRecord(record) {
    const records = this.getRecords();
    const existingIndex = records.findIndex(
      r => r.habitId === record.habitId && r.date === record.date
    );
    
    if (existingIndex !== -1) {
      records[existingIndex] = record;
    } else {
      records.push(record);
    }
    
    this.saveRecords(records);
  },

  getRecordsByDateRange(startDate, endDate) {
    const records = this.getRecords();
    return records.filter(r => r.date >= startDate && r.date <= endDate);
  },

  getRecordsByHabit(habitId) {
    const records = this.getRecords();
    return records.filter(r => r.habitId === habitId);
  }
};

module.exports = storage;