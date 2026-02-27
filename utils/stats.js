// 统计计算工具类
const dateUtils = require('./date');

const statsUtils = {
  // 计算习惯的完成率
  calculateCompletionRate(records, totalDays) {
    if (totalDays === 0) return 0;
    const completedDays = records.filter(r => r.completed).length;
    return Math.round((completedDays / totalDays) * 100);
  },

  // 计算连续完成天数
  calculateStreak(records) {
    if (records.length === 0) return 0;
    
    // 按日期排序
    const sortedRecords = records
      .filter(r => r.completed)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
    
    if (sortedRecords.length === 0) return 0;
    
    let streak = 0;
    const today = dateUtils.getToday();
    let currentDate = today;
    
    for (const record of sortedRecords) {
      if (record.date === currentDate) {
        streak++;
        // 计算前一天
        const prevDate = new Date(currentDate);
        prevDate.setDate(prevDate.getDate() - 1);
        currentDate = dateUtils.formatDate(prevDate);
      } else {
        break;
      }
    }
    
    return streak;
  },

  // 获取周统计数据
  getWeeklyStats(habits, records) {
    const weekRange = dateUtils.getWeekRange();
    const weekDates = dateUtils.getDateRange(weekRange.start, weekRange.end);
    
    return habits.map(habit => {
      const habitRecords = records.filter(r => 
        r.habitId === habit.id && 
        r.date >= weekRange.start && 
        r.date <= weekRange.end
      );
      
      const completedDays = habitRecords.filter(r => r.completed).length;
      const totalDays = weekDates.length;
      const completionRate = this.calculateCompletionRate(habitRecords, totalDays);
      
      return {
        habitId: habit.id,
        habitName: habit.name,
        completedDays,
        totalDays,
        completionRate
      };
    });
  },

  // 获取月统计数据
  getMonthlyStats(habits, records) {
    const monthRange = dateUtils.getMonthRange();
    const monthDates = dateUtils.getDateRange(monthRange.start, monthRange.end);
    
    return habits.map(habit => {
      const habitRecords = records.filter(r => 
        r.habitId === habit.id && 
        r.date >= monthRange.start && 
        r.date <= monthRange.end
      );
      
      const completedDays = habitRecords.filter(r => r.completed).length;
      const totalDays = monthDates.length;
      const completionRate = this.calculateCompletionRate(habitRecords, totalDays);
      const streak = this.calculateStreak(records.filter(r => r.habitId === habit.id));
      
      return {
        habitId: habit.id,
        habitName: habit.name,
        completedDays,
        totalDays,
        completionRate,
        streak
      };
    });
  },

  // 获取习惯的日历数据（用于显示月历）
  getHabitCalendarData(habitId, records, year, month) {
    const monthRange = dateUtils.getMonthRange(new Date(year, month - 1));
    const monthDates = dateUtils.getDateRange(monthRange.start, monthRange.end);
    
    const habitRecords = records.filter(r => 
      r.habitId === habitId && 
      r.date >= monthRange.start && 
      r.date <= monthRange.end
    );
    
    return monthDates.map(date => {
      const record = habitRecords.find(r => r.date === date);
      return {
        date,
        completed: record ? record.completed : false,
        note: record ? record.note : ''
      };
    });
  }
};

module.exports = statsUtils;