// components/habit-card/habit-card.js
Component({
  properties: {
    habit: {
      type: Object,
      value: {}
    },
    showActions: {
      type: Boolean,
      value: true
    }
  },

  data: {
    categoryIcons: {
      '健康': '❤️',
      '学习': '📚',
      '工作': '💼',
      '运动': '🏃',
      '阅读': '📖',
      '社交': '👥',
      '兴趣': '🎨',
      '其他': '⭐'
    },
    categoryColors: {
      '健康': 'red',
      '学习': 'blue',
      '工作': 'gray',
      '运动': 'green',
      '阅读': 'purple',
      '社交': 'pink',
      '兴趣': 'yellow',
      '其他': 'indigo'
    },
    categoryIcon: '⭐',
    categoryColorClass: 'category-gray',
    formattedDate: ''
  },

  observers: {
    'habit': function(habit) {
      if (habit && habit.category) {
        const categoryIcon = this.getCategoryIcon(habit.category);
        const categoryColorClass = this.getCategoryColorClass(habit.category);
        const formattedDate = this.formatDate(habit.createdAt);
        
        this.setData({
          categoryIcon,
          categoryColorClass,
          formattedDate
        });
      }
    }
  },

  methods: {
    getCategoryIcon(category) {
      return this.data.categoryIcons[category] || this.data.categoryIcons['其他'];
    },

    getCategoryColorClass(category) {
      const color = this.data.categoryColors[category] || 'gray';
      return `category-${color}`;
    },

    onEdit() {
      this.triggerEvent('edit', {
        habit: this.properties.habit
      });
    },

    onDelete() {
      const { habit } = this.properties;
      
      wx.showModal({
        title: '确认删除',
        content: `确定要删除习惯"${habit.name}"吗？这将同时删除所有相关记录。`,
        success: (res) => {
          if (res.confirm) {
            this.triggerEvent('delete', {
              habitId: habit.id
            });
          }
        }
      });
    },

    onToggleActive() {
      const { habit } = this.properties;
      
      this.triggerEvent('toggleActive', {
        habitId: habit.id,
        isActive: !habit.isActive
      });
    },

    formatDate(dateStr) {
      const date = new Date(dateStr);
      return date.toLocaleDateString('zh-CN');
    }
  }
});