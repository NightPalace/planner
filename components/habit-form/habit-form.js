// components/habit-form/habit-form.js
Component({
  properties: {
    // 初始数据
    initialData: {
      type: Object,
      value: {}
    },
    // 是否显示取消按钮
    showCancel: {
      type: Boolean,
      value: true
    }
  },

  data: {
    formData: {
      name: '',
      description: '',
      category: '健康',
      targetFrequency: 'daily',
      isActive: true
    },
    categories: [
      '健康', '学习', '工作', '运动', '阅读', '社交', '兴趣', '其他'
    ]
  },

  lifetimes: {
    attached() {
      // 组件实例进入页面节点树时执行
      this.initFormData();
    }
  },

  observers: {
    'initialData': function(newVal) {
      if (newVal && Object.keys(newVal).length > 0) {
        this.initFormData();
      }
    }
  },

  methods: {
    initFormData() {
      const { initialData } = this.properties;
      
      this.setData({
        formData: {
          name: initialData.name || '',
          description: initialData.description || '',
          category: initialData.category || '健康',
          targetFrequency: initialData.targetFrequency || 'daily',
          isActive: initialData.isActive !== undefined ? initialData.isActive : true
        }
      });
    },

    // 输入框变化处理
    onInputChange(e) {
      const { field } = e.currentTarget.dataset;
      const { value } = e.detail;
      
      this.setData({
        [`formData.${field}`]: value
      });
    },

    // 分类选择变化
    onCategoryChange(e) {
      const { value } = e.detail;
      const category = this.data.categories[value];
      
      this.setData({
        'formData.category': category
      });
    },

    // 频率选择变化
    onFrequencyChange(e) {
      const { value } = e.detail;
      
      this.setData({
        'formData.targetFrequency': value
      });
    },

    // 激活状态切换
    onActiveToggle(e) {
      const { value } = e.detail;
      
      this.setData({
        'formData.isActive': value.length > 0
      });
    },

    // 表单提交
    onSubmit() {
      const { formData } = this.data;
      
      // 验证必填字段
      if (!formData.name.trim()) {
        wx.showToast({
          title: '请输入习惯名称',
          icon: 'none'
        });
        return;
      }

      // 触发提交事件
      this.triggerEvent('submit', {
        ...formData,
        name: formData.name.trim(),
        description: formData.description.trim()
      });
    },

    // 取消操作
    onCancel() {
      this.triggerEvent('cancel');
    },

    // 重置表单
    reset() {
      this.setData({
        formData: {
          name: '',
          description: '',
          category: '健康',
          targetFrequency: 'daily',
          isActive: true
        }
      });
    }
  }
});