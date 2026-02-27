// pages/index/index.js - 习惯录入页面
const storage = require('../../utils/storage');

Page({
  data: {
    habits: [],
    showForm: false,
    editingHabit: null,
    filter: 'all', // all, active, inactive
    categoryFilter: 'all',
    categories: [],
    pickerRange: [],
    filteredHabits: [],
    activeHabitsCount: 0,
    inactiveHabitsCount: 0,
    formData: {
      name: '',
      description: '',
      category: '',
      targetFrequency: 'daily'
    }
  },

  onLoad() {
    this.loadHabits();
  },

  onShow() {
    this.loadHabits();
  },

  loadHabits() {
    const habits = storage.getHabits();
    // 使用预定义的分类列表
    const predefinedCategories = ['健康', '学习', '工作', '运动', '阅读', '社交', '兴趣', '其他'];
    // 获取现有习惯中的分类，并与预定义分类合并去重
    const existingCategories = [...new Set(habits.map(h => h.category))].filter(c => c && c.trim());
    const allCategories = [...new Set([...predefinedCategories, ...existingCategories])];
    const pickerRange = allCategories; // 移除"所有分类"选项
    
    this.setData({
      habits,
      categories: allCategories,
      pickerRange
    });
    
    this.updateFilteredData();
  },

  // 筛选相关方法
  onFilterChange(e) {
    this.setData({
      filter: e.currentTarget.dataset.filter
    });
    this.updateFilteredData();
  },

  onCategoryFilterChange(e) {
    const selectedIndex = e.detail.value;
    const selectedCategory = this.data.categories[selectedIndex];
    
    this.setData({
      categoryFilter: selectedCategory
    });
    this.updateFilteredData();
  },

  // 更新过滤后的数据
  updateFilteredData() {
    const { habits, filter, categoryFilter } = this.data;
    
    // 计算活跃和非活跃习惯数量
    const activeHabitsCount = habits.filter(habit => habit.isActive).length;
    const inactiveHabitsCount = habits.filter(habit => !habit.isActive).length;
    
    // 计算过滤后的习惯列表
    const filteredHabits = habits.filter(habit => {
      const statusMatch = filter === 'all' || 
        (filter === 'active' && habit.isActive) ||
        (filter === 'inactive' && !habit.isActive);
      
      const categoryMatch = categoryFilter === 'all' || habit.category === categoryFilter;
      
      return statusMatch && categoryMatch;
    });
    
    this.setData({
      filteredHabits,
      activeHabitsCount,
      inactiveHabitsCount
    });
  },

  // 表单相关方法
  showAddForm() {
    this.setData({
      showForm: true,
      editingHabit: null,
      formData: {
        name: '',
        description: '',
        category: '',
        targetFrequency: 'daily'
      }
    });
  },

  hideForm() {
    this.setData({
      showForm: false,
      editingHabit: null
    });
  },

  onFormInput(e) {
    const { field } = e.currentTarget.dataset;
    const { value } = e.detail;
    
    this.setData({
      [`formData.${field}`]: value
    });
  },

  onFormSubmit(e) {
    const formData = e.detail;
    const { editingHabit } = this.data;

    if (editingHabit) {
      // 编辑习惯
      storage.updateHabit(editingHabit.id, formData);
      
      wx.showToast({
        title: '习惯已更新',
        icon: 'success'
      });
    } else {
      // 添加新习惯
      const newHabit = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date(),
        isActive: true
      };
      
      storage.addHabit(newHabit);
      
      wx.showToast({
        title: '习惯已添加',
        icon: 'success'
      });
    }

    this.hideForm();
    this.loadHabits();
  },

  // 习惯操作方法
  onEditHabit(e) {
    const { habit } = e.detail;
    
    this.setData({
      showForm: true,
      editingHabit: habit,
      formData: {
        name: habit.name,
        description: habit.description || '',
        category: habit.category,
        targetFrequency: habit.targetFrequency,
        isActive: habit.isActive
      }
    });
  },

  onDeleteHabit(e) {
    const { habitId } = e.detail;
    
    storage.deleteHabit(habitId);
    this.loadHabits();
    
    wx.showToast({
      title: '习惯已删除',
      icon: 'success'
    });
  },

  onToggleActive(e) {
    const { habitId, isActive } = e.detail;
    
    storage.updateHabit(habitId, { isActive });
    this.loadHabits();
    
    wx.showToast({
      title: isActive ? '习惯已启用' : '习惯已暂停',
      icon: 'success'
    });
  },

});